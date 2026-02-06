import { useEffect, useMemo, useState, useCallback } from "react";
import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "@clerk/clerk-expo";
import { createRecipeDetailStyles } from "@/assets/styles/recipe-detail.styles";
import { useTheme } from "@/contexts/ThemeContext";
import LoadingSpinner from "@/components/LoadingSpinner";
import YouTubePlayer from "@/components/YouTubePlayer";
import { MealAPI } from "@/services/mealAPI";
import { useFavorites } from "@/hooks/useFavorites";
import { Recipe } from "@/types/recipe";


const RecipeDetailScreen = () => {
  const router = useRouter();
  const { user } = useUser();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { favoriteRecipes, addFavorite, removeFavorite } = useFavorites(user?.id);
  const { colors } = useTheme();
  const styles = createRecipeDetailStyles(colors);

  const isFavorite = useMemo(
    () => recipe ? favoriteRecipes.some(fav => fav.id === recipe.id) : false,
    [recipe, favoriteRecipes]
  );

  const handleToggleFavorite = useCallback(() => {
    if (!recipe) return;
    if (isFavorite) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  }, [recipe, isFavorite, addFavorite, removeFavorite]);

  const fetchRecipe = useCallback(async () => {
    if (!id) {
      setError("Recipe id is missing");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const result = await MealAPI.getMealById(String(id));
      if (!result) {
        setError("Recipe not found");
      }
      setRecipe(result);
    } catch (err) {
      console.error("Failed to load recipe", err);
      setError("Failed to load recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRecipe();
  }, [fetchRecipe]);

  const instructionSteps = useMemo(() => {
    if (!recipe?.instructions) return [];
    
    const text = recipe.instructions.trim();
    
   
    const numberedPattern = /^(\d+\.|STEP\s+\d+)/im;
    
    if (numberedPattern.test(text)) {
   
      const steps = text.split(/(?=\d+\.|STEP\s+\d+)/i)
        .map(step => step.trim())
        .filter(Boolean)
        .map(step => {
    
          return step.replace(/^(\d+\.|STEP\s+\d+:?\s*)/i, '').trim();
        })
        .filter(Boolean);
      
      return steps;
    }
    
   
    const paragraphs = text.split(/\n\s*\n/)
      .map(p => p.trim())
      .filter(Boolean);
    
    if (paragraphs.length > 1) {
      return paragraphs;
    }
    
   
    return text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }, [recipe?.instructions]);

  if (loading) {
    return <LoadingSpinner message="Loading recipe..." />;
  }

  if (error || !recipe) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, padding: 24, alignItems: "center", justifyContent: "center" }]}> 
        <Text style={{ color: colors.text, fontSize: 18, fontWeight: "700", marginBottom: 12 }}>
          {error ?? "Recipe not found"}
        </Text>
        <TouchableOpacity
          style={{ paddingHorizontal: 20, paddingVertical: 12, backgroundColor: colors.primary, borderRadius: 12 }}
          onPress={fetchRecipe}
          activeOpacity={0.8}
        >
          <Text style={{ color: colors.white, fontWeight: "700" }}>Retry</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ marginTop: 12, paddingHorizontal: 20, paddingVertical: 12 }}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={{ color: colors.textLight, fontWeight: "700" }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }] }>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Image
            source={{ uri: recipe.image }}
            style={styles.headerImage}
            contentFit="cover"
            transition={400}
          />
          <TouchableOpacity
            style={[
              styles.favoriteButton,
              isFavorite && { backgroundColor: colors.primary },
            ]}
            onPress={handleToggleFavorite}
            activeOpacity={0.8}
            accessibilityLabel={isFavorite ? "Remove from favorites" : "Add to favorites"}
            accessibilityRole="button"
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={isFavorite ? colors.white : colors.primary}
            />
          </TouchableOpacity>
          <View style={styles.titleSection}>
            <View style={styles.badgeRow}>
              {recipe.category && (
                <View style={styles.categoryBadge}>
                  <Ionicons name="pricetag" size={14} color={colors.white} />
                  <Text style={styles.categoryText}>{recipe.category}</Text>
                </View>
              )}
              {recipe.area && (
                <View style={styles.countryBadge}>
                  <Ionicons name="earth" size={14} color={colors.primary} />
                  <Text style={[styles.difficultyText, { color: colors.primary }]}>{recipe.area}</Text>
                </View>
              )}
            </View>
            <Text style={styles.recipeTitle} accessibilityRole="header">
              {recipe.title}
            </Text>
          </View>
        </View>

        <View style={styles.contentSection}>
          <View style={styles.statsContainer}>
            {recipe.cookTime && (
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <Ionicons name="time-outline" size={18} color={colors.primary} />
                </View>
                <Text style={styles.statValue}>{recipe.cookTime}</Text>
                <Text style={styles.statLabel}>Cook Time</Text>
              </View>
            )}
            {recipe.servings && (
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <Ionicons name="people-outline" size={18} color={colors.primary} />
                </View>
                <Text style={styles.statValue}>{recipe.servings}</Text>
                <Text style={styles.statLabel}>Servings</Text>
              </View>
            )}
          </View>

          {/* Vidéo YouTube */}
          {recipe.youtubeUrl && (
            <View style={styles.sectionContainer}>
              <View style={styles.sectionTitleRow}>
                <Ionicons 
                  name="play-circle" 
                  size={24} 
                  color={colors.primary}
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.sectionTitle}>Video Tutorial</Text>
              </View>
              <YouTubePlayer 
                videoId={recipe.youtubeUrl}
              />
            </View>
          )}

          <View style={styles.sectionContainer}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{recipe.ingredients.length}</Text>
              </View>
            </View>
            <View style={styles.ingredientsGrid}>
              {recipe.ingredients.map((item, index) => (
                <View key={`${item.ingredient}-${index}`} style={styles.ingredientCard}>
                  <View style={styles.checkboxContainer} />
                  <View style={styles.ingredientContent}>
                    <Text style={styles.ingredientAmount}>{item.measure}</Text>
                    <Text style={styles.ingredientText}>{item.ingredient}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sectionContainer}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionTitle}>Instructions</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{instructionSteps.length}</Text>
              </View>
            </View>
            <View style={styles.instructionsContainer}>
              {instructionSteps.map((step, index) => (
                <View key={`step-${index}`} style={styles.instructionCard}>
                  <View style={styles.instructionHeader}>
                    <View style={[styles.stepIndicator, { backgroundColor: colors.primary }]}> 
                      <Text style={styles.stepNumber}>{index + 1}</Text>
                    </View>
                    <View style={styles.instructionContent}>
                      <Text style={styles.stepLabelTop}>Step {index + 1}</Text>
                      <Text style={styles.instructionText}>{step}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default RecipeDetailScreen;
