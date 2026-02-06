import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Image } from "expo-image";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { useTheme } from "@/contexts/ThemeContext";
import { Category } from "@/types/recipe";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryName: string) => void;
}

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) => {
  const { colors } = useTheme();
  const styles = createHomeStyles(colors);
  return (
    <View style={styles.categoryFilterContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryFilterScrollContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category.name;
          return (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryButton}
              onPress={() => onSelectCategory(category.name)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.categoryImageWrapper,
                  isSelected && styles.categoryImageWrapperSelected,
                ]}
              >
                <Image
                  source={{ uri: category.image }}
                  style={styles.categoryImage}
                  contentFit="cover"
                  transition={300}
                />
              </View>
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.selectedCategoryText,
                ]}
                numberOfLines={1}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CategoryFilter;
