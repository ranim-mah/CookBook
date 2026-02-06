import { useCallback, useMemo } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, RefreshControl, useWindowDimensions } from "react-native";
import { useUser } from "@clerk/clerk-expo";
import searchStyles from "../../assets/styles/search.styles";
import { useTheme } from "../../contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import RecipeCard from "../../components/RecipeCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useSearch } from "../../hooks/useSearch";
import { useFavorites } from "../../hooks/useFavorites";


const SearchScreen = () => {
  const { user } = useUser();
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const styles = searchStyles(colors);
  const {
    searchQuery,
    setSearchQuery,
    searchType,
    setSearchType,
    recipes,
    loading,
    initialLoading,
    refreshing,
    error,
    onRefresh,
    retrySearch,
  } = useSearch();
  
  const { favoriteRecipes, addFavorite, removeFavorite } = useFavorites(user?.id);


  const numColumns = useMemo(() => {
    if (width >= 1400) return 4;  // Grand desktop
    if (width >= 1024) return 3;  // Desktop
    if (width >= 768) return 3;   // Tablette
    return 2;                      // Mobile
  }, [width]);


 
  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
  }, [setSearchQuery]);


  if (initialLoading) {
    return <LoadingSpinner message="Loading recipes..." />;
  }


  if (error && !recipes.length) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }] }>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={80} color={colors.error} />
          <Text style={[styles.errorTitle, { color: colors.error }]}>Oops! Something went wrong</Text>
          <Text style={[styles.errorMessage, { color: colors.textSecondary || colors.text }]}>{error}</Text>
          <TouchableOpacity
            style={[styles.retryButton, { backgroundColor: colors.primary }]}
            onPress={retrySearch}
            activeOpacity={0.8}
          >
            <Ionicons name="refresh-outline" size={20} color={colors.onPrimary || colors.white} />
            <Text style={[styles.retryButtonText, { color: colors.onPrimary || colors.white }]}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }


  return (
    <View style={[styles.container, { backgroundColor: colors.background }] }>
      {/* SEARCH SECTION */}
      <View style={styles.searchSection}>
        <View style={styles.contentWrapper}>
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={20}
              color={colors.textLight}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search recipes"
              placeholderTextColor={colors.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={handleClearSearch}
                style={styles.clearButton}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle" size={20} color={colors.textLight} />
              </TouchableOpacity>
            )}
          </View>

          {/* FILTER BUTTONS */}
          <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, searchType === "name" && styles.filterButtonActive]}
            onPress={() => setSearchType("name")}
            activeOpacity={0.7}
          >
            <Ionicons 
              name="text-outline" 
              size={16} 
              color={searchType === "name" ? colors.white : colors.primary} 
            />
            <Text style={[styles.filterButtonText, searchType === "name" && styles.filterButtonTextActive]}>
              Name
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterButton, searchType === "ingredient" && styles.filterButtonActive]}
            onPress={() => setSearchType("ingredient")}
            activeOpacity={0.7}
          >
            <Ionicons 
              name="nutrition-outline" 
              size={16} 
              color={searchType === "ingredient" ? colors.white : colors.primary} 
            />
            <Text style={[styles.filterButtonText, searchType === "ingredient" && styles.filterButtonTextActive]}>
              Ingredient
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterButton, searchType === "area" && styles.filterButtonActive]}
            onPress={() => setSearchType("area")}
            activeOpacity={0.7}
          >
            <Ionicons 
              name="earth-outline" 
              size={16} 
              color={searchType === "area" ? colors.white : colors.primary} 
            />
            <Text style={[styles.filterButtonText, searchType === "area" && styles.filterButtonTextActive]}>
              Area
            </Text>
          </TouchableOpacity>
        </View>
        </View>
      </View>

      {/* RESULTS SECTION */}
      <FlatList
        style={styles.resultsSection}
        ListHeaderComponent={
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsTitle}>
              {searchQuery ? `Results for "${searchQuery}"` : "Popular Recipes"}
            </Text>
            <Text style={styles.resultsCount}>
              {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"}
            </Text>
          </View>
        }
        data={recipes}
        renderItem={({ item }) => (
          <RecipeCard 
            recipe={item} 
            favoriteRecipes={favoriteRecipes}
            onAddFavorite={addFavorite}
            onRemoveFavorite={removeFavorite}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        key={numColumns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.recipesGrid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={loading ? <View style={styles.loadingContainer}><LoadingSpinner message="Searching recipes..." size="small" /></View> : <NoResultsFound searchQuery={searchQuery} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={6}
      />
    </View>
  );
};

export default SearchScreen;


function NoResultsFound({ searchQuery }) {
  const { colors } = useTheme();
  const styles = searchStyles(colors);
  return (
    <View style={[styles.emptyState, { backgroundColor: colors.background }] }>
      <View style={styles.emptyIconContainer}>
        <Ionicons name="search-outline" size={64} color={colors.textLight} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>No recipes found</Text>
      <Text style={[styles.emptyDescription, { color: colors.textLight }]}>
        {searchQuery
          ? `No results for "${searchQuery}". Try different keywords`
          : "Try searching for recipes or ingredients"}
      </Text>
    </View>
  );
}