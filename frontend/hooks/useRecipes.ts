import { useState, useEffect, useCallback } from "react";
import { MealAPI } from "../services/mealAPI";
import { Recipe, Category } from "../types/recipe";

interface RecipesState {
  recipes: Recipe[];
  categories: Category[];
  featuredRecipe: Recipe | null;
  selectedCategory: string | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  categoryLoading: boolean;
}

export const useRecipes = () => {
  const [state, setState] = useState<RecipesState>({
    recipes: [],
    categories: [],
    featuredRecipe: null,
    selectedCategory: null,
    loading: true,
    refreshing: false,
    error: null,
    categoryLoading: false,
  });

  const loadData = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      const [apiCategories, randomMeals, featuredMeal] = await Promise.all([
        MealAPI.getCategories(),
        MealAPI.getRandomMeals(12),
        MealAPI.getRandomMeal(),
      ]);

      const transformedFeatured = featuredMeal ?? null;

      setState((prev) => ({
        ...prev,
        categories: apiCategories,
        selectedCategory: prev.selectedCategory || apiCategories[0]?.name || null,
        recipes: randomMeals,
        featuredRecipe: transformedFeatured,
        loading: false,
        error: null,
      }));
    } catch (error) {
      console.error("Error loading data:", error);
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Failed to load recipes. Please check your connection and try again.",
      }));
    }
  }, []);

  const loadCategoryData = useCallback(async (category: string) => {
    try {
      setState((prev) => ({ ...prev, categoryLoading: true, error: null }));

      const meals = await MealAPI.filterByCategory(category);

      setState((prev) => ({
        ...prev,
        recipes: meals,
        categoryLoading: false,
      }));
    } catch (error) {
      console.error("Error loading category data:", error);
      setState((prev) => ({
        ...prev,
        recipes: [],
        categoryLoading: false,
        error: `Failed to load ${category} recipes. Please try again.`,
      }));
    }
  }, []);

  const handleCategorySelect = useCallback(
    async (category: string) => {
      if (category === state.selectedCategory) return;

      setState((prev) => ({ ...prev, selectedCategory: category }));
      await loadCategoryData(category);
    },
    [state.selectedCategory, loadCategoryData]
  );

  const onRefresh = useCallback(async () => {
    setState((prev) => ({ ...prev, refreshing: true }));
    await loadData();
    setState((prev) => ({ ...prev, refreshing: false }));
  }, [loadData]);

  const retryLoading = useCallback(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    ...state,
    handleCategorySelect,
    onRefresh,
    retryLoading,
  };
};
