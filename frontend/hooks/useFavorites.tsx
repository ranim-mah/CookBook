import { useState, useEffect, useCallback, useRef } from "react";
import { Alert } from "react-native";
import { API_URL } from "../constants/api";


interface Favorite {
  id: string;
  recipeId?: string;
  [key: string]: any;
}

interface UseFavoritesState {
  favoriteRecipes: Favorite[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
}


const FETCH_TIMEOUT = 10000; 
const MAX_RETRIES = 3;


const fetchWithTimeout = async (url: string, options: RequestInit = {}, timeout = FETCH_TIMEOUT) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};


export const useFavorites = (userId?: string) => {
  const [state, setState] = useState<UseFavoritesState>({
    favoriteRecipes: [],
    loading: !userId,
    refreshing: false,
    error: null,
  });

  const previousUserIdRef = useRef<string | undefined>(undefined);
  const isFetchingRef = useRef(false);
  const mountedRef = useRef(true);
  const isFirstRenderRef = useRef(true);


  const loadFavorites = useCallback(
    async (retryCount = 0) => {

      if (!userId) {
        console.log("useFavorites: No userId provided, skipping load");
        setState((prev) => ({ ...prev, loading: false, error: null }));
        return;
      }

      if (isFetchingRef.current) {
        console.log("useFavorites: Already fetching, skipping...");
        return;
      }

      isFetchingRef.current = true;

      try {
        console.log(`useFavorites: Loading favorites for user ${userId}...`);
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const url = `${API_URL}/favorites/${userId}`;
        console.log(`useFavorites: Fetching from ${url}`);

        const response = await fetchWithTimeout(url, {}, FETCH_TIMEOUT);

        if (!mountedRef.current) {
          console.log("useFavorites: Component unmounted, aborting");
          return;
        }

        console.log(`useFavorites: Response status ${response.status}`);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const favorites = await response.json();
        console.log(`useFavorites: Loaded ${favorites.length} favorites`);


        const transformedFavorites = favorites.map((favorite: any) => ({
          ...favorite,
          id: favorite.recipeId || favorite.id,
        }));

        if (mountedRef.current) {
          setState((prev) => ({
            ...prev,
            favoriteRecipes: transformedFavorites,
            loading: false,
            error: null,
          }));
        }
      } catch (error: any) {
        console.error("useFavorites: Error loading favorites", {
          error: error.message,
          userId,
        });


        if (retryCount < MAX_RETRIES && error.name === "AbortError") {
          console.log(`useFavorites: Retrying (${retryCount + 1}/${MAX_RETRIES})...`);
          setTimeout(() => {
            if (mountedRef.current) {
              loadFavorites(retryCount + 1);
            }
          }, 1000 * (retryCount + 1)); 
          return;
        }

        if (mountedRef.current) {
          setState((prev) => ({
            ...prev,
            loading: false,
            error: getErrorMessage(error),
          }));
        }
      } finally {
        isFetchingRef.current = false;
      }
    },
    [userId] 
  );


  const removeFavorite = useCallback(
    async (recipeId: string) => {
      if (!userId) {
        console.log("useFavorites: Cannot remove favorite - no userId");
        return;
      }

      console.log(`useFavorites: Removing favorite ${recipeId}`);

      let previousFavorites: Favorite[] = [];
      setState((prev) => {
        previousFavorites = prev.favoriteRecipes;
        return {
          ...prev,
          favoriteRecipes: prev.favoriteRecipes.filter((f) => f.id !== recipeId),
        };
      });

      try {
        const url = `${API_URL}/favorites/${userId}/${recipeId}`;
        console.log(`useFavorites: DELETE ${url}`);

        const response = await fetchWithTimeout(
          url,
          { method: "DELETE" },
          FETCH_TIMEOUT
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        console.log("useFavorites: Favorite removed successfully");
        Alert.alert("Success", "Recipe removed from favorites", [{ text: "OK" }]);
      } catch (error: any) {
        console.error("useFavorites: Error removing favorite", {
          error: error.message,
          recipeId,
          userId,
        });

        if (mountedRef.current) {
          setState((prev) => ({
            ...prev,
            favoriteRecipes: previousFavorites,
          }));
        }

        Alert.alert("Error", "Failed to remove favorite. Please try again.", [
          { text: "OK" },
        ]);
      }
    },
    [userId] 
  );

  const addFavorite = useCallback(
    async (recipe: any) => {
      if (!userId) {
        console.log("useFavorites: Cannot add favorite - no userId");
        Alert.alert("Error", "You must be logged in to add favorites", [{ text: "OK" }]);
        return;
      }

      console.log(`useFavorites: Adding favorite ${recipe.id}`);

      const newFavorite: Favorite = {
        id: recipe.id,
        recipeId: recipe.id,
        title: recipe.title,
        image: recipe.image,
        cookTime: recipe.cookTime || '',
        servings: recipe.servings || '',
      };

      let previousFavorites: Favorite[] = [];
      setState((prev) => {
        previousFavorites = prev.favoriteRecipes;
        return {
          ...prev,
          favoriteRecipes: [...prev.favoriteRecipes, newFavorite],
        };
      });

      try {
        const url = `${API_URL}/favorites`;
        console.log(`useFavorites: POST ${url}`, { userId, recipeId: recipe.id });

        const response = await fetchWithTimeout(
          url,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId,
              recipeId: recipe.id,
              title: recipe.title,
              image: recipe.image,
              cookTime: recipe.cookTime || '',
              servings: recipe.servings || '',
            }),
          },
          FETCH_TIMEOUT
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        console.log("useFavorites: Favorite added successfully");
        Alert.alert("Success", "Recipe added to favorites!", [{ text: "OK" }]);
      } catch (error: any) {
        console.error("useFavorites: Error adding favorite", {
          error: error.message,
          recipeId: recipe.id,
          userId,
        });

        if (mountedRef.current) {
          setState((prev) => ({
            ...prev,
            favoriteRecipes: previousFavorites,
          }));
        }

        Alert.alert("Error", "Failed to add favorite. Please try again.", [
          { text: "OK" },
        ]);
      }
    },
    [userId]
  );


  const onRefresh = useCallback(async () => {
    console.log("useFavorites: Manual refresh triggered");
    setState((prev) => ({ ...prev, refreshing: true }));
    await loadFavorites();
    if (mountedRef.current) {
      setState((prev) => ({ ...prev, refreshing: false }));
    }
  }, [loadFavorites]);


  const retryLoading = useCallback(() => {
    console.log("useFavorites: Retry button clicked");
    loadFavorites();
  }, [loadFavorites]);


  useEffect(() => {
    console.log("useFavorites: Effect triggered", { userId, previousUserId: previousUserIdRef.current, isFirstRender: isFirstRenderRef.current });
    mountedRef.current = true;


    if (userId && (isFirstRenderRef.current || previousUserIdRef.current !== userId)) {
      console.log("useFavorites: Loading favorites for userId:", userId);
      loadFavorites();
      previousUserIdRef.current = userId;
      isFirstRenderRef.current = false;
    }

    return () => {
      console.log("useFavorites: Component unmounting, cleanup");
      mountedRef.current = false;
      isFetchingRef.current = false;
    };
  }, [userId, loadFavorites]); 

  return {
    ...state,
    onRefresh,
    removeFavorite,
    addFavorite,
    retryLoading,
    reloadFavorites: loadFavorites,
  };
};


function getErrorMessage(error: any): string {
  if (error.name === "AbortError") {
    return "Request timeout. Please check your internet connection and try again.";
  }

  if (error.message?.includes("Network request failed")) {
    return "Network error. Please check your internet connection.";
  }

  if (error.message?.includes("HTTP 404")) {
    return "Favorites not found. This might be your first time here!";
  }

  if (error.message?.includes("HTTP 500")) {
    return "Server error. Our team has been notified. Please try again later.";
  }

  return "Failed to load your favorites. Please check your connection and try again.";
}