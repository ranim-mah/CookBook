export interface Ingredient {
  ingredient: string;
  measure: string;
}

export interface Recipe {
  id: string;
  title: string;
  image: string;
  description?: string;
  instructions?: string;
  area?: string;
  category?: string;
  tags?: string[];
  cookTime?: string;
  servings?: string;
  youtubeUrl?: string;
  sourceUrl?: string;
  ingredients: Ingredient[];
}

export interface Category {
  id: string;
  name: string;
  image?: string;
  description?: string;
}
