import { useSignUp } from "@clerk/clerk-expo";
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

import { createAuthStyles } from "../../assets/styles/auth.styles";
import { useTheme } from "@/contexts/ThemeContext";
import VerifyEmail from "./verify-email";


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

const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) errors.push("At least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("One uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("One lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("One number");
  
  return { isValid: errors.length === 0, errors };
};



const SignUpScreen = () => {
  const router = useRouter();
  const { isLoaded, signUp } = useSignUp();
  const { colors } = useTheme();

  const authStyles = createAuthStyles(colors);

  const emailInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);
  const confirmPasswordInputRef = useRef<TextInput>(null);
  const shakeAnimation = useRef(new Animated.Value(0)).current;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");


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
    setConfirmPasswordError("");


    if (!email) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError("Please enter a valid email");
      isValid = false;
    }

 
    const passwordValidation = validatePassword(password);
    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (!passwordValidation.isValid) {
      setPasswordError(passwordValidation.errors[0]);
      isValid = false;
    }


    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password");
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      isValid = false;
    }


    if (!isValid) {
      triggerShake();
    }

    return isValid;
  };


  const handleSignUp = async () => {
    if (!validateForm()) return;
    if (!isLoaded) return;

    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await signUp.create({ 
        emailAddress: email.trim().toLowerCase(), 
        password 
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setPendingVerification(true);
    } catch (err) {
      const clerkError = err as ClerkError;
      const errorMessage = clerkError.errors?.[0]?.message || "Failed to create account";
      
      triggerShake();
      Alert.alert("Sign Up Error", errorMessage);
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setLoading(false);
    }
  };


  const getPasswordStrength = () => {
    if (!password) return null;
    
    const validation = validatePassword(password);
    const strength = 4 - validation.errors.length;
    
    return {
      strength,
      color: 
        strength === 4 ? colors.success || "#10B981" :
        strength >= 2 ? colors.warning || "#F59E0B" :
        colors.error || "#EF4444",
      label:
        strength === 4 ? "Strong" :
        strength >= 2 ? "Medium" :
        "Weak"
    };
  };

  const passwordStrength = getPasswordStrength();


  if (pendingVerification) {
    return (
      <VerifyEmail 
        email={email} 
        onBack={() => setPendingVerification(false)} 
      />
    );
  }

  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
        style={authStyles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={authStyles.contentRow}>
            {/* IMAGE SECTION */}
            <View style={authStyles.imageSection}>
              <Image
                source={require("../../assets/images/i2.jpg")}
                style={authStyles.sideImage}
                contentFit="cover"
                transition={300}
              />
              <View style={authStyles.imageOverlay}>
                <Text style={authStyles.overlayTitle}>Cooki</Text>
                <Text style={authStyles.overlaySubtitle}>
                  Create your account to save your favorite recipes
                </Text>
              </View>
            </View>

            {/* FORM SECTION */}
            <View style={authStyles.formSection}>
              <Text style={authStyles.title}>Create Account</Text>
              <Text style={authStyles.subtitle}>Sign up to get started</Text>

              {/* FORM */}
              <Animated.View 
            style={[
              authStyles.formContainer,
              { transform: [{ translateX: shakeAnimation }] } as any
            ]}
          >
            {/* EMAIL INPUT */}
            <View style={authStyles.inputContainer}>
              <View
                style={[
                  authStyles.textInputWrapper,
                  emailFocused && authStyles.inputFocused,
                  emailError && authStyles.inputError,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={emailFocused ? colors.primary : colors.textLight}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  ref={emailInputRef}
                  style={authStyles.textInput}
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
                />
              </View>
              {emailError ? (
                <Text style={authStyles.errorText}>{emailError}</Text>
              ) : null}
            </View>

            {/* PASSWORD INPUT */}
            <View style={authStyles.inputContainer}>
              <View
                style={[
                  authStyles.textInputWrapper,
                  passwordFocused && authStyles.inputFocused,
                  passwordError && authStyles.inputError,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={passwordFocused ? colors.primary : colors.textLight}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  ref={passwordInputRef}
                  style={[authStyles.textInput, { flex: 1 }]}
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
                  autoComplete="password-new"
                  textContentType="newPassword"
                  returnKeyType="next"
                  onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
                  editable={!loading}
                  accessibilityLabel="Password input"
                />
                <TouchableOpacity
                  style={authStyles.eyeButton}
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

              {/* PASSWORD STRENGTH */}
              {password && passwordStrength && (
                <View style={{ marginTop: 8 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <View style={{ flex: 1, height: 4, backgroundColor: colors.gray200, borderRadius: 2 }}>
                      <View
                        style={{
                          width: `${(passwordStrength.strength / 4) * 100}%`,
                          height: "100%",
                          backgroundColor: passwordStrength.color,
                          borderRadius: 2,
                        }}
                      />
                    </View>
                    <Text style={{ fontSize: 12, fontWeight: "600", color: passwordStrength.color }}>
                      {passwordStrength.label}
                    </Text>
                  </View>
                </View>
              )}

              {passwordError ? (
                <Text style={authStyles.errorText}>{passwordError}</Text>
              ) : null}
            </View>

            {/* CONFIRM PASSWORD INPUT */}
            <View style={authStyles.inputContainer}>
              <View
                style={[
                  authStyles.textInputWrapper,
                  confirmPasswordFocused && authStyles.inputFocused,
                  confirmPasswordError && authStyles.inputError,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={confirmPasswordFocused ? colors.primary : colors.textLight}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  ref={confirmPasswordInputRef}
                  style={[authStyles.textInput, { flex: 1 }]}
                  placeholder="Confirm password"
                  placeholderTextColor={colors.placeholder}
                  value={confirmPassword}
                  onChangeText={(text: string) => {
                    setConfirmPassword(text);
                    if (confirmPasswordError) setConfirmPasswordError("");
                  }}
                  onFocus={() => setConfirmPasswordFocused(true)}
                  onBlur={() => setConfirmPasswordFocused(false)}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  textContentType="newPassword"
                  returnKeyType="done"
                  onSubmitEditing={handleSignUp}
                  editable={!loading}
                  accessibilityLabel="Confirm password input"
                />
                <TouchableOpacity
                  style={authStyles.eyeButton}
                  onPress={() => {
                    setShowConfirmPassword(!showConfirmPassword);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={colors.textLight}
                  />
                </TouchableOpacity>
              </View>
              {confirmPasswordError ? (
                <Text style={authStyles.errorText}>{confirmPasswordError}</Text>
              ) : null}
            </View>

            {/* SIGN UP BUTTON */}
            <TouchableOpacity
              style={[
                authStyles.authButton,
                loading && authStyles.buttonDisabled,
              ]}
              onPress={handleSignUp}
              disabled={loading}
              activeOpacity={0.8}
              accessibilityLabel="Sign up button"
            >
              {loading ? (
                <View style={authStyles.buttonContent}>
                  <ActivityIndicator color={colors.white} />
                  <Text style={[authStyles.buttonText, { marginLeft: 10 }]}>
                    Creating Account...
                  </Text>
                </View>
              ) : (
                <Text style={authStyles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>


            <View style={authStyles.dividerContainer}>
              <View style={authStyles.divider} />
              <Text style={authStyles.dividerText}>OR</Text>
              <View style={authStyles.divider} />
            </View>

            {/* SIGN IN LINK */}
            <TouchableOpacity
              style={authStyles.linkContainer}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.back();
              }}
              activeOpacity={0.7}
            >
              <Text style={authStyles.linkText}>
                Already have an account?{" "}
                <Text style={authStyles.link}>Sign In</Text>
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

export default SignUpScreen;