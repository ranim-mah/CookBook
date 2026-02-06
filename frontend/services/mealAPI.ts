import { Category, Recipe, Ingredient } from "../types/recipe";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchJson<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

function buildIngredients(meal: Record<string, any>): Ingredient[] {
  const ingredients: Ingredient[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && String(name).trim()) {
      ingredients.push({
        ingredient: String(name).trim(),
        measure: measure ? String(measure).trim() : "",
      });
    }
  }
  return ingredients;
}

function transformMealData(meal: any): Recipe | null {
  if (!meal) return null;

  const ingredients = buildIngredients(meal);
  

  let description = undefined;
  if (meal.strInstructions) {
    const instructionsText = String(meal.strInstructions)
      .split(/\r?\n/)
      .map((line: string) => line.trim())
      .filter(Boolean);
    

    for (const line of instructionsText) {

      let cleaned = line
        .replace(/^(STEP\s+\d+:?\s*)/i, '')       
        .replace(/^\d+[\.\)\s:]+/, '')             
        .trim();
      

      if (cleaned.length > 0 && !/^[\d\.\,\-\)\(]*$/.test(cleaned)) {
        description = cleaned;
        break;
      }
    }
  }

  return {
    id: String(meal.idMeal),
    title: meal.strMeal ?? "Recipe",
    image: meal.strMealThumb ?? "",
    description: description,
    instructions: meal.strInstructions ?? "",
    area: meal.strArea || undefined,
    category: meal.strCategory || undefined,
    tags: meal.strTags
      ? String(meal.strTags)
          .split(",")
          .map((tag: string) => tag.trim())
          .filter(Boolean)
      : [],
    cookTime: meal.cookTime || meal.strCookTime || "30 mins",
    servings: meal.servings || meal.strServings || "2 servings",
    youtubeUrl: meal.strYoutube || undefined,
    sourceUrl: meal.strSource || undefined,
    ingredients,
  };
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function getCategories(): Promise<Category[]> {
  const data = await fetchJson<{ categories: any[] }>("/categories.php");
  return (data.categories || []).map((cat, index) => ({
    id: cat.idCategory ?? String(index + 1),
    name: cat.strCategory,
    image: cat.strCategoryThumb,
    description: cat.strCategoryDescription,
  }));
}

async function getRandomMeals(count = 12): Promise<Recipe[]> {
  const data = await fetchJson<{ meals: any[] }>("/search.php?s=");
  const meals = data.meals || [];
  const sample = shuffleArray(meals).slice(0, count);
  return sample
    .map((meal) => transformMealData(meal))
    .filter((meal): meal is Recipe => Boolean(meal));
}

async function getRandomMeal(): Promise<Recipe | null> {
  const data = await fetchJson<{ meals: any[] }>("/random.php");
  const meal = data.meals?.[0];
  return transformMealData(meal);
}

async function getMealById(id: string): Promise<Recipe | null> {
  const data = await fetchJson<{ meals: any[] }>(`/lookup.php?i=${encodeURIComponent(id)}`);
  const meal = data.meals?.[0];
  return transformMealData(meal);
}

async function filterByCategory(category: string): Promise<Recipe[]> {
  const data = await fetchJson<{ meals: any[] }>(`/filter.php?c=${encodeURIComponent(category)}`);
  const meals = data.meals || [];


  const detailedMeals = await Promise.all(
    meals.slice(0, 12).map(async (meal) => {
      const detailed = await getMealById(String(meal.idMeal));
      if (detailed) return detailed;
      return transformMealData(meal);
    })
  );

  return detailedMeals.filter((meal): meal is Recipe => Boolean(meal));
}

async function searchMealsByName(query: string): Promise<Recipe[]> {
  const data = await fetchJson<{ meals: any[] | null }>(`/search.php?s=${encodeURIComponent(query)}`);
  const meals = data.meals || [];
  return meals
    .map((meal) => transformMealData(meal))
    .filter((meal): meal is Recipe => Boolean(meal));
}

async function filterByIngredient(ingredient: string): Promise<Recipe[]> {
  const data = await fetchJson<{ meals: any[] | null }>(`/filter.php?i=${encodeURIComponent(ingredient)}`);
  const meals = data.meals || [];


  const detailedMeals = await Promise.all(
    meals.slice(0, 12).map(async (meal) => {
      const detailed = await getMealById(String(meal.idMeal));
      return detailed;
    })
  );

  return detailedMeals.filter((meal): meal is Recipe => Boolean(meal));
}

async function filterByArea(area: string): Promise<Recipe[]> {
  const data = await fetchJson<{ meals: any[] | null }>(`/filter.php?a=${encodeURIComponent(area)}`);
  const meals = data.meals || [];


  const detailedMeals = await Promise.all(
    meals.slice(0, 12).map(async (meal) => {
      const detailed = await getMealById(String(meal.idMeal));
      return detailed;
    })
  );

  return detailedMeals.filter((meal): meal is Recipe => Boolean(meal));
}

async function getIngredients(): Promise<string[]> {
  if (ingredientCache) return ingredientCache;
  const data = await fetchJson<{ meals: { strIngredient: string }[] | null }>("/list.php?i=list");
  ingredientCache = (data.meals || []).map((item) => item.strIngredient).filter(Boolean);
  return ingredientCache;
}

async function resolveIngredientName(query: string): Promise<string | null> {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const ingredients = await getIngredients();
  const exact = ingredients.find((i) => i.toLowerCase() === q);
  if (exact) return exact;
  const startsWith = ingredients.find((i) => i.toLowerCase().startsWith(q));
  if (startsWith) return startsWith;
  const includes = ingredients.find((i) => i.toLowerCase().includes(q));
  if (includes) return includes;
  return null;
}

let areaCache: string[] | null = null;
let ingredientCache: string[] | null = null;

async function getAreas(): Promise<string[]> {
  if (areaCache) return areaCache;
  const data = await fetchJson<{ meals: { strArea: string }[] | null }>("/list.php?a=list");
  areaCache = (data.meals || []).map((item) => item.strArea).filter(Boolean);
  return areaCache;
}

async function searchByAreaName(query: string): Promise<Recipe[]> {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const areas = await getAreas();
  const exact = areas.find((a) => a.toLowerCase() === normalized);
  const startsWith = areas.find((a) => a.toLowerCase().startsWith(normalized));
  const includes = areas.find((a) => a.toLowerCase().includes(normalized));

  const match = exact || startsWith || includes;
  if (!match) return [];

  return filterByArea(match);
}

export const MealAPI = {
  getCategories,
  getRandomMeals,
  getRandomMeal,
  getMealById,
  filterByCategory,
  filterByArea,
  getAreas,
  searchByAreaName,
  getIngredients,
  resolveIngredientName,
  searchMealsByName,
  filterByIngredient,
  transformMealData,
};
