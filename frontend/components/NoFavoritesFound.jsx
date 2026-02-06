import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/contexts/ThemeContext";
import { createFavoritesStyles } from "@/assets/styles/favorites.styles";

function NoFavoritesFound() {
  const router = useRouter();
  const { colors } = useTheme();
  const favoritesStyles = createFavoritesStyles(colors);

  return (
    <View style={favoritesStyles.emptyContainer}>
      <Ionicons name="heart-outline" size={80} color={colors.textSecondary} style={{ marginBottom: 16 }} />
      <Text style={favoritesStyles.emptyText}>No favorites yet</Text>
      <TouchableOpacity
        style={{ marginTop: 24, backgroundColor: colors.primary, borderRadius: 24, paddingHorizontal: 24, paddingVertical: 12, flexDirection: 'row', alignItems: 'center' }}
        onPress={() => router.push("/")}
      >
        <Ionicons name="search" size={18} color={colors.onPrimary || '#fff'} style={{ marginRight: 8 }} />
        <Text style={{ color: colors.onPrimary || '#fff', fontWeight: 'bold', fontSize: 16 }}>Explore Recipes</Text>
      </TouchableOpacity>
    </View>
  );
}

export default NoFavoritesFound;