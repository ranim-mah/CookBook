import express from 'express';
import { ENV } from './config/env.js';
import { db } from './config/db.js';
import { favoritesTable } from './db/schema.js';
import { eq, and } from 'drizzle-orm';
import { Pool } from '@neondatabase/serverless';
import job from "./config/cron.js";


const app = express();
const PORT = ENV.PORT || 5001;

if (ENV.NODE_ENV === "production") job.start();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({success:true});
});

// TEMPORARY ENDPOINT - Delete after running once
app.get("/api/migrate-database", async (req, res) => {
  try {
    const pool = new Pool({ connectionString: ENV.DATABASE_URL });
    
    // Drop existing table
    await pool.query('DROP TABLE IF EXISTS favorites CASCADE');
    
    // Create new table with correct schema
    await pool.query(`
      CREATE TABLE favorites (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        recipe_id VARCHAR(255) NOT NULL,
        title TEXT NOT NULL,
        image TEXT,
        cook_time TEXT,
        servings TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT favorites_user_id_recipe_id_unique UNIQUE (user_id, recipe_id)
      );
    `);
    
    await pool.end();
    
    res.status(200).json({ 
      success: true, 
      message: "Database migrated successfully! You can now delete this endpoint." 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

app.post("/api/favorites", async (req, res) => {

  try {
    const { userId , recipeId, title, image, cookTime, servings } = req.body;

    if(!userId || !recipeId || !title){
      return  res.status(400).json({ error: "Missing required fields" });
    }

    // Check if favorite already exists
    const existing = await db.select().from(favoritesTable).where(
      and(
        eq(favoritesTable.userId, userId),
        eq(favoritesTable.recipeId, String(recipeId))
      )
    );

    if (existing.length > 0) {
      return res.status(200).json(existing[0]);
    }

    const newFavorite = await db.insert(favoritesTable).values({
      userId,
      recipeId: String(recipeId),
      title,
      image,
      cookTime,
      servings
    }).returning();

    res.status(201).json(newFavorite[0]);

  } catch (error) {
    console.error("Error adding favorite:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }

});

app.get("/api/favorites/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const favorites = await db.select().from(favoritesTable).where(
      eq(favoritesTable.userId, userId)
    );

    res.status(200).json(favorites);
    

  } catch (error) {
    console.error("Error fetching favorites:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
});


app.delete("/api/favorites/:userId/:recipeId", async (req, res) => {
  try {
    const { userId, recipeId } = req.params;

    if (!userId || !recipeId) {
      return res.status(400).json({ error: "userId and recipeId are required" });
    }

    const deletedCount = await db.delete(favoritesTable)
      .where(
        and(
          eq(favoritesTable.userId, userId),
          eq(favoritesTable.recipeId, String(recipeId))
        )
      )
      .returning();

    res.status(200).json({ message: "Favorite deleted successfully", deleted: deletedCount.length });
  } catch (error) {
    console.error("Error deleting favorite:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on port:`, PORT);
});