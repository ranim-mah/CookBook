// Script Node.js pour corriger les anciens favoris en ajoutant cookTime et servings manquants
// À placer dans backend/src/fixOldFavorites.js

import { db } from "./config/db.js";
import { favoritesTable } from "./db/schema.js";
import fetch from "node-fetch";

const BASE_MEALDB_URL = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=";

async function fixFavorites() {
  const favorites = await db.select().from(favoritesTable);
  let updated = 0;

  for (const fav of favorites) {
    if (!fav.cookTime || !fav.servings) {
      // On va chercher les infos manquantes depuis l'API externe
      try {
        const res = await fetch(BASE_MEALDB_URL + fav.recipeId);
        const data = await res.json();
        const meal = data.meals && data.meals[0];
        if (meal) {
          const cookTime = meal.cookTime || meal.strCookTime || "30 mins";
          const servings = meal.servings || meal.strServings || "2 servings";
          await db.update(favoritesTable)
            .set({ cookTime, servings })
            .where(favoritesTable.id.eq(fav.id));
          updated++;
          console.log(`Favori ${fav.id} corrigé.`);
        }
      } catch (e) {
        console.error(`Erreur correction favori ${fav.id}:`, e.message);
      }
    }
  }
  console.log(`Correction terminée. Favoris mis à jour: ${updated}`);
}

fixFavorites().then(() => process.exit(0));
