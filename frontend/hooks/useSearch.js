import { useState, useEffect, useCallback } from "react";
import { MealAPI } from "../services/mealAPI";
import { useDebounce } from "./useDebounce";


export const useSearch = () => {

  const [state, setState] = useState({
    searchQuery: "",
    searchType: "name",
    recipes: [],
    loading: false,
    initialLoading: true,
    refreshing: false,
    error: null,
  });

  const debouncedSearchQuery = useDebounce(state.searchQuery, 300);


  const performSearch = useCallback(async (query, searchType) => {
    try {
  
      if (!query.trim()) {
        const randomMeals = await MealAPI.getRandomMeals(12);
        console.log("Random meals from API:", randomMeals.length);
        return randomMeals;
      }

      let results = [];

      switch (searchType) {
        case "ingredient": {
          const trimmed = query.trim();
          if (!trimmed) {
            results = [];
            break;
          }

          const resolved = await MealAPI.resolveIngredientName(trimmed);
          console.log("Ingredient resolved:", resolved);
          if (resolved) {
            results = await MealAPI.filterByIngredient(resolved);
            console.log("Ingredient search (raw):", results.length);

            const q = trimmed.toLowerCase();
            results = results.filter((r) =>
              (r.ingredients || []).some((ing) => ing.ingredient.toLowerCase().includes(q))
            );
            console.log("Ingredient search (filtered):", results.length);
          } else {
            results = [];
          }
          break;
        }
        case "area": {
          results = await MealAPI.searchByAreaName(query);
          console.log("Area search:", results.length);
          break;
        }
        case "name":
        default: {
          results = await MealAPI.searchMealsByName(query);
          console.log("Name search:", results.length);
          break;
        }
      }

      return results.slice(0, 12);
    } catch (error) {
      console.error("Error performing search:", error);
      throw error;
    }
  }, []);


  const loadInitialData = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, initialLoading: true, error: null }));

      const results = await performSearch("", "name");

      setState((prev) => ({
        ...prev,
        recipes: results,
        initialLoading: false,
        error: null,
      }));
    } catch (error) {
      console.error("Error loading initial data:", error);
      setState((prev) => ({
        ...prev,
        initialLoading: false,
        error: "Failed to load recipes. Please check your connection and try again.",
      }));
    }
  }, [performSearch]);


  const handleSearch = useCallback(
    async (query, searchType) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const results = await performSearch(query, searchType);

        setState((prev) => ({
          ...prev,
          recipes: results,
          loading: false,
          error: null,
        }));
      } catch (error) {
        console.error("Error searching:", error);
        setState((prev) => ({
          ...prev,
          recipes: [],
          loading: false,
          error: "Search failed. Please try again.",
        }));
      }
    },
    [performSearch]
  );


  const onRefresh = useCallback(async () => {
    setState((prev) => ({ ...prev, refreshing: true }));
    await loadInitialData();
    setState((prev) => ({ ...prev, refreshing: false }));
  }, [loadInitialData]);


  const retrySearch = useCallback(() => {
    if (state.initialLoading) {
      loadInitialData();
    } else {
      handleSearch(debouncedSearchQuery, state.searchType);
    }
  }, [state.initialLoading, state.searchType, debouncedSearchQuery, loadInitialData, handleSearch]);


  const setSearchQuery = useCallback((query) => {
    setState((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const setSearchType = useCallback((type) => {
    setState((prev) => ({ ...prev, searchType: type }));
  }, []);


  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);


  useEffect(() => {
    if (!state.initialLoading) {
      handleSearch(debouncedSearchQuery, state.searchType);
    }
  }, [debouncedSearchQuery, state.searchType, state.initialLoading, handleSearch]);


  return {
    searchQuery: state.searchQuery,
    setSearchQuery,
    searchType: state.searchType,
    setSearchType,
    recipes: state.recipes,
    loading: state.loading,
    initialLoading: state.initialLoading,
    refreshing: state.refreshing,
    error: state.error,
    onRefresh,
    retrySearch,
  };
};