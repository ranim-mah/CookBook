import { Slot } from "expo-router";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import SafeScreen from "@/components/SafeScreen";

import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ThemeButton from "@/components/ThemeButton";

const publishableKey = "pk_test_cGVhY2VmdWwtaG9ybmV0LTQ0LmNsZXJrLmFjY291bnRzLmRldiQ";

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
        <ThemeProvider>
          <SafeAreaView style={{ flex: 1}}>
            <Slot />
            <ThemeButton />

          </SafeAreaView>
        </ThemeProvider>
    </ClerkProvider>
  );
}