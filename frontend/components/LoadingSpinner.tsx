import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";


interface LoadingSpinnerProps {
  message?: string;
  size?: "small" | "large";
}


const LoadingSpinner = ({ message = "Loading...", size = "large" }: LoadingSpinnerProps) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }] }>
      <ActivityIndicator size={size} color={colors.primary} />
      {message && <Text style={[styles.message, { color: colors.textLight }]}>{message}</Text>}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "500",
  },
});

export default LoadingSpinner;