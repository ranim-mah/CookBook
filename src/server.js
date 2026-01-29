import express from 'express';
import { ENV } from './config/env.js';
import { db } from './config/db.js';
import { favoritesTable } from './db/schema.js';
import { eq, and } from 'drizzle-orm';
import job from "./config/cron.js";


const app = express();
const PORT = ENV.PORT || 5001;

if (ENV.NODE_ENV === "production") job.start();

app.use(express.json());

// CORS middleware
// CORS middleware - Version simplifiée pour développement
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); // Autorise tout
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

app.get("/api/health", (req, res) => {
  res.status(200).json({success:true});
});

app.post("/api/favorites", async (req, res) => {

  try {
    const { userId , recipeId, title, image, cookTime, servings } = req.body;

    if(!userId || !recipeId || !title){
      return  res.status(400).json({ error: "Missing required fields" });
    }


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