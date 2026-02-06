import { Slot, useRouter, useSegments } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;
    
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [isLoaded]);

  useEffect(() => {
    if (!isReady || !isLoaded) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (isSignedIn && inAuthGroup) {
      setTimeout(() => {
        router.replace("/(tabs)" as any);
      }, 50);
    }
  }, [isSignedIn, isReady, isLoaded, segments]);

  if (!isLoaded || !isReady) { 
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Slot />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#fff',
  },
});