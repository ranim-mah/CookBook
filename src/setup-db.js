import { drizzle } from 'drizzle-orm/neon-serverless';
import { Pool } from '@neondatabase/serverless';
import { ENV } from './config/env.js';

async function dropAndRecreateTables() {
  console.log('🔧 Dropping and recreating favorites table...');
  
  const pool = new Pool({ connectionString: ENV.DATABASE_URL });
  const db = drizzle(pool);
  
  try {
    // Drop existing table
    await pool.query('DROP TABLE IF EXISTS favorites');
    console.log('✅ Dropped existing favorites table');
    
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
    console.log('✅ Created new favorites table with correct schema');
    
    // Test insert
    const result = await pool.query(`
      INSERT INTO favorites (user_id, recipe_id, title, image, cook_time, servings)
      VALUES ('test-user-123', '52772', 'Test Recipe', 'http://test.jpg', '30 mins', '2')
      RETURNING *;
    `);
    console.log('✅ Test insert successful:', result.rows[0]);
    
    // Test query
    const favorites = await pool.query(`
      SELECT * FROM favorites WHERE user_id = 'test-user-123';
    `);
    console.log('✅ Test query successful:', favorites.rows);
    
    // Clean up test data
    await pool.query(`DELETE FROM favorites WHERE user_id = 'test-user-123'`);
    console.log('✅ Test data cleaned up');
    
    console.log('\n🎉 Database setup complete!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await pool.end();
  }
}

dropAndRecreateTables();
