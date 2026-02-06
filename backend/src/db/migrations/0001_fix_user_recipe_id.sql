ALTER TABLE "favorites"
DROP CONSTRAINT
IF
  EXISTS "favorites_user_id_recipe_id_unique";

  ALTER TABLE "favorites"
  ALTER COLUMN "user_id" TYPE varchar(255);

  ALTER TABLE "favorites"
  ALTER COLUMN "recipe_id" TYPE varchar(255);

  ALTER TABLE "favorites"
  ADD CONSTRAINT "favorites_user_id_recipe_id_unique" UNIQUE ("user_id", "recipe_id");