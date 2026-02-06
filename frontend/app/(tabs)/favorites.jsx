import { View, Text, Alert, TouchableOpacity, FlatList, RefreshControl, useWindowDimensions } from "react-native";
import { useClerk, useUser } from "@clerk/clerk-expo";
import { useCallback, useMemo, useRef } from "react";
import { useFocusEffect } from "expo-router";
import { createFavoritesStyles } from "../../assets/styles/favorites.styles";
import { useTheme } from "../../contexts/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import RecipeCard from "../../components/RecipeCard";
import NoFavoritesFound from "../../components/NoFavoritesFound";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useFavorites } from "../../hooks/useFavorites";

const FavoritesScreen = () => {
  const { signOut } = useClerk();
  const { user } = useUser();
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const favoritesStyles = createFavoritesStyles(colors);
  const {
    favoriteRecipes,
    loading,
    refreshing,
    error,
    onRefresh,
    removeFavorite,
    addFavorite,
    retryLoading,
    reloadFavorites: loadFavorites,
  } = useFavorites(user?.id);

 
  const hasFocusedOnce = useRef(false);
  useFocusEffect(
    useCallback(() => {
      if (hasFocusedOnce.current && user?.id) {
        console.log('FavoritesScreen: Re-focused, reloading');
        loadFavorites();
      }
      hasFocusedOnce.current = true;
    }, [user?.id])
  );


  const numColumns = useMemo(() => {
    if (width >= 1400) return 4;
    if (width >= 1024) return 3;
    if (width >= 768) return 3;
    return 2;
  }, [width]);


  const handleSignOut = useCallback(() => {
    if (typeof window !== 'undefined' && window.confirm("Are you sure you want to logout?")) {
      signOut();
    } else if (typeof window === 'undefined') {
      Alert.alert("Logout", "Are you sure you want to logout?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            signOut();
          },
        },
      ]);
    }
  }, [signOut]);


  const handleRemoveFavorite = useCallback(
    (recipeId) => {
      Alert.alert(
        "Remove Favorite",
        "Are you sure you want to remove this recipe from your favorites?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Remove",
            style: "destructive",
            onPress: () => removeFavorite(recipeId),
          },
        ]
      );
    },
    [removeFavorite]
  );


  if (loading && !refreshing) {
    return <LoadingSpinner message="Loading your favorites..." />;
  }

  if (error && !favoriteRecipes.length) {
    return (
      <View style={[favoritesStyles.container, { backgroundColor: colors.background }]}>
        <View style={favoritesStyles.errorWrapper}>
          <Ionicons name="alert-circle-outline" size={80} color={colors.error} style={{ marginBottom: 16 }} />
          <Text style={favoritesStyles.errorTitle}>Oops! Something went wrong</Text>
          <Text style={favoritesStyles.errorMessage}>{error}</Text>
          <TouchableOpacity
            style={favoritesStyles.retryButton}
            onPress={retryLoading}
            activeOpacity={0.8}
          >
            <Ionicons name="refresh-outline" size={20} color={colors.onPrimary || '#fff'} style={{ marginRight: 8 }} />
            <Text style={favoritesStyles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[favoritesStyles.container, { backgroundColor: colors.background }]}>
      <FlatList
        ListHeaderComponent={
          <View style={favoritesStyles.contentWrapper}>
            <View style={favoritesStyles.header}>
              {/* Titre et compteur à gauche */}
              <View style={favoritesStyles.headerLeft}>
                <Text style={[favoritesStyles.title, { color: colors.text }]}>Favorites</Text>
                <View style={favoritesStyles.counterContainerBelow}>
                  <Ionicons name="book-outline" size={18} color={colors.primary} style={{ marginRight: 4 }} />
                  <Text style={[favoritesStyles.counterText, { color: colors.textSecondary || colors.text }]}> 
                    {favoriteRecipes.length} {favoriteRecipes.length === 1 ? 'recipe' : 'recipes'}
                  </Text>
                </View>
              </View>

              {/* Bouton logout à droite */}
              <View style={favoritesStyles.headerRight}>
                <TouchableOpacity
                  style={favoritesStyles.logoutButton}
                  onPress={handleSignOut}
                  activeOpacity={0.7}
                >
                  <Ionicons name="log-out-outline" size={22} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        }
        data={favoriteRecipes}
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
        columnWrapperStyle={favoritesStyles.row}
        contentContainerStyle={favoritesStyles.recipesGrid}
        ListEmptyComponent={<NoFavoritesFound />}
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
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default FavoritesScreen;