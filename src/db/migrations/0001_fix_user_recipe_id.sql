-- Drop existing constraints if they exist
ALTER TABLE "favorites"
DROP CONSTRAINT
IF
  EXISTS "favorites_user_id_recipe_id_unique";

  -- Modify user_id and recipe_id columns to be varchar
  ALTER TABLE "favorites"
  ALTER COLUMN "user_id" TYPE varchar(255)
  , ALTER COLUMN "recipe_id" TYPE varchar(255);

  -- Add unique constraint on user_id and recipe_id
  ALTER TABLE "favorites"
  ADD CONSTRAINT "favorites_user_id_recipe_id_unique" UNIQUE ("user_id", "recipe_id");