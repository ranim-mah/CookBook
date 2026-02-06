import React from "react";
import { View, Text, ScrollView, TouchableOpacity, FlatList, RefreshControl, useWindowDimensions } from "react-native";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import CategoryFilter from "../../components/CategoryFilter";
import LoadingSpinner from "../../components/LoadingSpinner";
import RecipeCard from "../../components/RecipeCard";
import { useTheme } from "../../contexts/ThemeContext";
import { useFavorites } from "../../hooks/useFavorites";
import { useUser } from "@clerk/clerk-expo";
import { useRecipes } from "../../hooks/useRecipes";
import { useRouter } from "expo-router";
import createHomeStyles from "../../assets/styles/home.styles";

const HomeScreen = () => {
  const { colors } = useTheme();
  const { user } = useUser();
  const { favoriteRecipes, addFavorite, removeFavorite } = useFavorites(user?.id);
  const {
    featuredRecipe,
    categories,
    selectedCategory,
    loading,
    recipes,
    refreshing,
    onRefresh,
    handleCategorySelect,
    categoryLoading
  } = useRecipes();

  const hasCategories = Array.isArray(categories) && categories.length > 0;
  const hasRecipes = Array.isArray(recipes) && recipes.length > 0;

  const { width } = useWindowDimensions();
  let numColumns = 2;
  if (width >= 1400) numColumns = 4;
  else if (width >= 1024) numColumns = 3;
  else if (width >= 768) numColumns = 3;

  const router = useRouter();
  const handleRecipePress = (recipe: any) => {
    if (recipe && recipe.id) {
      router.push(`/recipe/${recipe.id}`);
    }
  };
  const styles = createHomeStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 20, backgroundColor: colors.background }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Recipe */}
        {featuredRecipe && (
          <View style={styles.featuredSection}>
            <TouchableOpacity 
              style={styles.featuredCard}
              onPress={() => handleRecipePress(featuredRecipe)}
              activeOpacity={0.95}
            >
              <View style={styles.featuredImageContainer}>
                <Image
                  source={{ uri: featuredRecipe.image }}
                  style={styles.featuredImage}
                  contentFit="cover"
                  transition={400}
                />
                <View style={styles.featuredOverlay} pointerEvents="box-none">
                  {/* Badge Featured en haut */}
                  <View style={styles.featuredTopRow}>
                    <View style={styles.featuredBadge}>
                      <Ionicons name="star" size={14} color={colors.white} />
                      <Text style={styles.featuredBadgeText}>Featured</Text>
                    </View>
                  </View>
                  
                  {/* Titre et métadonnées en bas */}
                  <View style={styles.featuredContentBottom}>
                    <Text
                      style={styles.featuredTitle}
                      numberOfLines={2}
                      accessibilityRole="header"
                    >
                      {featuredRecipe.title}
                    </Text>
                    <View style={styles.featuredMetaContainer}>
                      {featuredRecipe.cookTime && (
                        <View style={styles.featuredMetaBadge}>
                          <Ionicons name="time-outline" size={16} color={colors.white} />
                          <Text style={styles.featuredMetaText}>{featuredRecipe.cookTime}</Text>
                        </View>
                      )}
                      {featuredRecipe.servings && (
                        <View style={styles.featuredMetaBadge}>
                          <Ionicons name="people-outline" size={16} color={colors.white} />
                          <Text style={styles.featuredMetaText}>{featuredRecipe.servings}</Text>
                        </View>
                      )}
                      {featuredRecipe.area && (
                        <View style={styles.featuredMetaBadge}>
                          <Ionicons name="location-outline" size={16} color={colors.white} />
                          <Text style={styles.featuredMetaText} numberOfLines={1}>{featuredRecipe.area}</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Category Filter */}
        {hasCategories && (
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
        )}

        {/* Recipes Section */}
        <View style={styles.recipesSection}>
          <View style={styles.sectionHeader}> 
            <Text style={[styles.sectionTitle, { color: colors.text }]} accessibilityRole="header">
              {selectedCategory}
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textLight }]}> 
              {categoryLoading || loading ? '' : (hasRecipes ? `${recipes.length} recipes` : "No recipes")}
            </Text>
            {categoryLoading && (
              <View style={{ paddingTop: 8 }}>
                <LoadingSpinner size="small" />
              </View>
            )}
          </View>
          {(loading || categoryLoading) ? (
            <View style={{ paddingVertical: 40, alignItems: "center" }}>
              <LoadingSpinner message="Loading recipes..." size="small" />
            </View>
          ) : hasRecipes ? (
            <FlatList
              data={recipes}
              renderItem={({ item }) => (
                <RecipeCard 
                  recipe={item} 
                  favoriteRecipes={favoriteRecipes.map(fav => ({
                    id: fav.id,
                    title: fav.title || '',
                    image: fav.image || '',
                    ingredients: fav.ingredients || [],
                    description: fav.description,
                    instructions: fav.instructions,
                    area: fav.area,
                    category: fav.category,
                    tags: fav.tags,
                    cookTime: fav.cookTime,
                    servings: fav.servings,
                    youtubeUrl: fav.youtubeUrl,
                    sourceUrl: fav.sourceUrl,
                  }))}
                  onAddFavorite={addFavorite}
                  onRemoveFavorite={removeFavorite}
                />
              )}
              keyExtractor={(item) => item.id.toString()}
              numColumns={numColumns}
              key={numColumns}
              columnWrapperStyle={styles.row}
              contentContainerStyle={styles.recipesGrid}
              scrollEnabled={false}
              windowSize={10}
              initialNumToRender={6}
            />
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconContainer}>
                <Ionicons 
                  name="restaurant-outline" 
                  size={64} 
                  color={colors.textLight} 
                />
              </View>
              <Text style={styles.emptyTitle}>No recipes found</Text>
              <Text style={styles.emptyDescription}>
                Try selecting a different category
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;