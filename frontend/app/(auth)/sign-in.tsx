import { useSignIn } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useState, useRef } from "react";
import {
  View,
  Text,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";

import authStyles from "../../assets/styles/auth.styles";
import { useTheme } from "@/contexts/ThemeContext";

interface ClerkError {
  errors?: Array<{
    message: string;
    code?: string;
  }>;
}


const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};


const SignInScreen = () => {
  const router = useRouter();
  const { signIn, setActive, isLoaded } = useSignIn();
  const { colors } = useTheme();
  const styles = authStyles(colors);

  // Refs
  const emailInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);
  const shakeAnimation = useRef(new Animated.Value(0)).current;

  // State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");


  const triggerShake = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };


  const validateForm = (): boolean => {
    let isValid = true;

    // Reset errors
    setEmailError("");
    setPasswordError("");

    // Email validation
    if (!email) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError("Please enter a valid email");
      isValid = false;
    }

    // Password validation
    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters");
      isValid = false;
    }

    if (!isValid) {
      triggerShake();
    }

    return isValid;
  };


  const handleSignIn = async () => {
    if (!validateForm()) return;
    
    console.log("isLoaded:", isLoaded);
    console.log("signIn available:", !!signIn);
    
    if (!isLoaded || !signIn) {
      console.log("Clerk not loaded yet");
      Alert.alert("Error", "Clerk authentication is not ready. Please try again.");
      return;
    }

    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      console.log("Starting sign in with:", { email: email.trim().toLowerCase() });
      
      const signInAttempt = await signIn.create({
        identifier: email.trim().toLowerCase(),
        password,
      });

      console.log("Sign in attempt received:", signInAttempt);
      console.log("Sign in attempt status:", signInAttempt.status);

      if (signInAttempt.status === "complete") {
        console.log("✅ Sign in complete! Setting active session...");
        
        await setActive({ session: signInAttempt.createdSessionId });
        console.log("✅ Session activated!");
        
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        
        console.log("✅ Navigating to home...");
        router.replace("/(tabs)");
        console.log("✅ Navigation called!");
      } else {
        console.log("❌ Status is NOT complete:", signInAttempt.status);
        console.log("Full response:", JSON.stringify(signInAttempt, null, 2));
        
        if (typeof window !== 'undefined' && window.alert) {
          window.alert(`Cannot sign in. Status: ${signInAttempt.status}`);
        } else {
          Alert.alert(
            "Sign In Failed",
            `Cannot sign in. Status: ${signInAttempt.status}. Please contact support.`,
            [{ text: "OK", style: "default" }]
          );
        }
      }
    } catch (err: any) {
      console.error("Sign in catch block - error:", err);
      console.error("Error type:", typeof err);
      console.error("Error keys:", Object.keys(err || {}));
      console.error("Error message:", err?.message);
      console.error("Clerk errors:", err?.errors);
      
      triggerShake();
      
      const clerkError = err as ClerkError;
      const errorMessage = clerkError?.errors?.[0]?.message || err?.message || "Sign in failed. Please try again.";
      
      console.error("Error message to show:", errorMessage);
      
      Alert.alert(
        "Sign In Error",
        errorMessage,
        [{ text: "OK", style: "default" }]
      );
    } finally {
      console.log("Finally block - setting loading to false");
      setLoading(false);
    }
  };


  const handleForgotPassword = () => {

    Alert.alert(
      "Reset Password",
      "Password reset feature coming soon!",
      [{ text: "OK", style: "default" }]
    );
  };


  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.contentRow}>
            {/* IMAGE SECTION */}
            <View style={styles.imageSection}>
              <Image
                source={require("../../assets/images/i1.jpg")}
                style={styles.sideImage}
                contentFit="cover"
                transition={300}
              />
              <View style={styles.imageOverlay}>
                <Text style={styles.overlayTitle}>Cooki</Text>
                <Text style={styles.overlaySubtitle}>
                  Discover delicious recipes from around the world
                </Text>
              </View>
            </View>

            {/* FORM SECTION */}
            <View style={styles.formSection}>

         
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          {/* FORM */}
          <Animated.View 
            style={[
              styles.formContainer,
              { transform: [{ translateX: shakeAnimation }] } as any
            ]}
          >
            {/* EMAIL INPUT */}
            <View style={styles.inputContainer}>
              <View
                style={[
                  styles.textInputWrapper,
                  emailFocused && styles.inputFocused,
                  emailError && styles.inputError,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={emailFocused ? colors.primary : colors.textLight}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={emailInputRef}
                  style={styles.textInput}
                  placeholder="Email address"
                  placeholderTextColor={colors.placeholder}
                  value={email}
                  onChangeText={(text: string) => {
                    setEmail(text);
                    if (emailError) setEmailError("");
                  }}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                  editable={!loading}
                  accessibilityLabel="Email input"
                  accessibilityHint="Enter your email address"
                />
              </View>
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}
            </View>

            {/* PASSWORD INPUT */}
            <View style={styles.inputContainer}>
              <View
                style={[
                  styles.textInputWrapper,
                  passwordFocused && styles.inputFocused,
                  passwordError && styles.inputError,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={passwordFocused ? colors.primary : colors.textLight}
                  style={styles.inputIcon}
                />
                <TextInput
                  ref={passwordInputRef}
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="Password"
                  placeholderTextColor={colors.placeholder}
                  value={password}
                  onChangeText={(text: string) => {
                    setPassword(text);
                    if (passwordError) setPasswordError("");
                  }}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoComplete="password"
                  textContentType="password"
                  returnKeyType="done"
                  onSubmitEditing={handleSignIn}
                  editable={!loading}
                  accessibilityLabel="Password input"
                  accessibilityHint="Enter your password"
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => {
                    setShowPassword(!showPassword);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  activeOpacity={0.7}
                  accessibilityLabel={showPassword ? "Hide password" : "Show password"}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={colors.textLight}
                  />
                </TouchableOpacity>
              </View>
              {passwordError ? (
                <Text style={styles.errorText}>{passwordError}</Text>
              ) : null}
            </View>

          
            <TouchableOpacity
              style={styles.forgotPasswordContainer}
              onPress={handleForgotPassword}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotPasswordText}>
                Forgot Password?
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.authButton,
                loading && styles.buttonDisabled,
              ]}
              onPress={handleSignIn}
              disabled={loading}
              activeOpacity={0.8}
              accessibilityLabel="Sign in button"
              accessibilityHint="Double tap to sign in"
            >
              {loading ? (
                <View style={styles.buttonContent}>
                  <ActivityIndicator color={colors.white} />
                  <Text style={[styles.buttonText, { marginLeft: 10 }]}> 
                    Signing In...
                  </Text>
                </View>
              ) : (
                <Text style={styles.buttonText}>Sign In</Text>
              )}
            </TouchableOpacity>

                 <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.divider} />
            </View>

            <TouchableOpacity
              style={styles.linkContainer}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push("/(auth)/sign-up" as any);
              }}
              activeOpacity={0.7}
              accessibilityLabel="Sign up link"
              accessibilityHint="Navigate to sign up screen"
            >
              <Text style={styles.linkText}>
                Don't have an account?{" "}
                <Text style={styles.link}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
            </Animated.View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SignInScreen;