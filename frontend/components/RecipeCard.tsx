import React, { useMemo } from "react";
import { View, Text, TouchableOpacity, Pressable, GestureResponderEvent } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "../contexts/ThemeContext";
import { createHomeStyles } from "../assets/styles/home.styles";
import { Recipe } from "../types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
  favoriteRecipes: Recipe[];
  onAddFavorite: (recipe: Recipe) => void;
  onRemoveFavorite: (id: string) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, favoriteRecipes, onAddFavorite, onRemoveFavorite }) => {
  const { colors } = useTheme();
  const router = useRouter();
  const styles = createHomeStyles(colors);

  const isFavorite = useMemo(
    () => favoriteRecipes.some((fav: Recipe) => fav.id === recipe.id),
    [favoriteRecipes, recipe.id]
  );

  const handleToggleFavorite = (e: GestureResponderEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      onRemoveFavorite(recipe.id);
    } else {
      onAddFavorite(recipe);
    }
  };

  const handlePress = () => {
    if (recipe && recipe.id) {
      router.push(`/recipe/${recipe.id}`);
    }
  };

  return (
    <Pressable
      style={styles.recipeCard}
      onPress={handlePress}
      android_ripple={{ color: colors.primary + "20" }}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: recipe.image }}
          style={styles.image}
          contentFit="cover"
          transition={400}
        />
        <View style={styles.recipeMetaOverlay}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={colors.white} />
            <Text style={[styles.metaText, { fontSize: 11 }]}>{recipe.cookTime ? recipe.cookTime : '—'}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="people-outline" size={12} color={colors.white} />
            <Text style={[styles.metaText, { fontSize: 11 }]}>{recipe.servings ? recipe.servings : '—'}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            isFavorite && { backgroundColor: colors.primary },
          ]}
          onPress={handleToggleFavorite}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={20}
            color={isFavorite ? colors.white : colors.primary}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.title}
        </Text>
        {recipe.instructions && (
          <Text style={styles.description} numberOfLines={2}>
            {recipe.instructions.substring(0, 80)}...
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export default RecipeCard;