/**
 * Script to fix the production database schema on Render
 * 
 * This script:
 * 1. Drops the existing favorites table (if exists)
 * 2. Creates a new table with correct VARCHAR types for user_id and recipe_id
 * 3. Adds a unique constraint to prevent duplicate favorites
 * 
 * HOW TO RUN ON RENDER:
 * 1. Go to your Render dashboard
 * 2. Select your backend service
 * 3. Go to "Shell" tab
 * 4. Run: node src/fix-production-db.js
 */

import { Pool } from '@neondatabase/serverless';
import { ENV } from './config/env.js';

async function fixProductionDatabase() {
  console.log('🔧 Starting database schema migration...');
  console.log('📍 Database URL:', ENV.DATABASE_URL ? 'Connected' : 'NOT FOUND');
  
  const pool = new Pool({ connectionString: ENV.DATABASE_URL });
  
  try {
    // Drop existing table
    console.log('\n1️⃣ Dropping existing favorites table...');
    await pool.query('DROP TABLE IF EXISTS favorites CASCADE');
    console.log('   ✅ Table dropped');
    
    // Create new table with correct schema
    console.log('\n2️⃣ Creating new favorites table with VARCHAR types...');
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
    console.log('   ✅ Table created with correct schema');
    
    // Verify table structure
    console.log('\n3️⃣ Verifying table structure...');
    const tableInfo = await pool.query(`
      SELECT column_name, data_type, character_maximum_length
      FROM information_schema.columns
      WHERE table_name = 'favorites'
      ORDER BY ordinal_position;
    `);
    console.log('   ✅ Table columns:');
    tableInfo.rows.forEach(col => {
      const type = col.character_maximum_length 
        ? `${col.data_type}(${col.character_maximum_length})`
        : col.data_type;
      console.log(`      - ${col.column_name}: ${type}`);
    });
    
    // Test insert
    console.log('\n4️⃣ Testing insert operation...');
    const testResult = await pool.query(`
      INSERT INTO favorites (user_id, recipe_id, title, image, cook_time, servings)
      VALUES ('test-user-123', 'test-recipe-456', 'Test Recipe', 'https://example.com/image.jpg', '30 mins', '4')
      RETURNING *;
    `);
    console.log('   ✅ Test insert successful');
    
    // Test query
    console.log('\n5️⃣ Testing query operation...');
    const queryResult = await pool.query(`
      SELECT * FROM favorites WHERE user_id = 'test-user-123';
    `);
    console.log(`   ✅ Query successful - Found ${queryResult.rows.length} record(s)`);
    
    // Clean up test data
    console.log('\n6️⃣ Cleaning up test data...');
    await pool.query(`DELETE FROM favorites WHERE user_id = 'test-user-123'`);
    console.log('   ✅ Test data removed');
    
    console.log('\n🎉 DATABASE MIGRATION COMPLETE!');
    console.log('\n✨ Your favorites feature is now ready to use.');
    console.log('   - user_id: VARCHAR(255) ✓');
    console.log('   - recipe_id: VARCHAR(255) ✓');
    console.log('   - Unique constraint: ✓');
    
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.error('\n📋 Full error:', error);
    process.exit(1);
  } finally {
    await pool.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the migration
fixProductionDatabase();
