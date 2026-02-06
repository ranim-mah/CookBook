import { useSignUp } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useState, useRef, useEffect } from "react";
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


interface VerifyEmailProps {
  email: string;
  onBack: () => void; 
}

interface ClerkError {
  errors?: Array<{
    message: string;
    code?: string;
  }>;
}


const VerifyEmail = ({ email, onBack }: VerifyEmailProps) => {
  const router = useRouter();
  const { isLoaded, signUp, setActive } = useSignUp();
  const { colors } = useTheme();
  const authStyles = createAuthStyles(colors);


  const input1Ref = useRef<TextInput>(null) as React.RefObject<TextInput>;
  const input2Ref = useRef<TextInput>(null) as React.RefObject<TextInput>;
  const input3Ref = useRef<TextInput>(null) as React.RefObject<TextInput>;
  const input4Ref = useRef<TextInput>(null) as React.RefObject<TextInput>;
  const input5Ref = useRef<TextInput>(null) as React.RefObject<TextInput>;
  const input6Ref = useRef<TextInput>(null) as React.RefObject<TextInput>;
  const shakeAnimation = useRef(new Animated.Value(0)).current;


  const [code1, setCode1] = useState("");
  const [code2, setCode2] = useState("");
  const [code3, setCode3] = useState("");
  const [code4, setCode4] = useState("");
  const [code5, setCode5] = useState("");
  const [code6, setCode6] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);


  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);


  useEffect(() => {
    setTimeout(() => input1Ref.current?.focus(), 500);
  }, []);


  const triggerShake = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };


  const handleCodeChange = (
    text: string,
    index: number,
    setter: (value: string) => void,
    nextRef: React.RefObject<TextInput> | null
  ) => {

    const numericText = text.replace(/[^0-9]/g, "");
    
    if (numericText.length <= 1) {
      setter(numericText);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      

      if (numericText.length === 1 && nextRef) {
        nextRef.current?.focus();
      }
    }
  };


  const handleKeyPress = (
    e: any,
    index: number,
    currentValue: string,
    prevRef: React.RefObject<TextInput> | null
  ) => {
    if (e.nativeEvent.key === "Backspace" && !currentValue && prevRef) {
      prevRef.current?.focus();
    }
  };


  const handleVerification = async () => {
    const fullCode = `${code1}${code2}${code3}${code4}${code5}${code6}`;
    
    if (fullCode.length !== 6) {
      triggerShake();
      Alert.alert("Invalid Code", "Please enter all 6 digits");
      return;
    }

    if (!isLoaded) return;

    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({ 
        code: fullCode 
      });

      if (signUpAttempt.status === "complete") {
        console.log("Email verification complete, session created");
        await setActive({ session: signUpAttempt.createdSessionId });
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        
        console.log("Navigating to home screen");
        await new Promise(resolve => setTimeout(resolve, 800));
        router.replace("/(tabs)");
      } else {
        triggerShake();
        Alert.alert("Verification Failed", "Please check your code and try again.");
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      const clerkError = err as ClerkError;
      const errorMessage = clerkError.errors?.[0]?.message || "Verification failed";
      
      triggerShake();
      Alert.alert("Verification Error", errorMessage);
      console.error(JSON.stringify(err, null, 2));
      

      setCode1("");
      setCode2("");
      setCode3("");
      setCode4("");
      setCode5("");
      setCode6("");
      input1Ref.current?.focus();
    } finally {
      setLoading(false);
    }
  };


  const handleResendCode = async () => {
    if (!canResend || !isLoaded) return;

    setResendLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Code Sent", "A new verification code has been sent to your email");
      

      setCountdown(60);
      setCanResend(false);
      
 
      setCode1("");
      setCode2("");
      setCode3("");
      setCode4("");
      setCode5("");
      setCode6("");
      input1Ref.current?.focus();
    } catch (err) {
      const clerkError = err as ClerkError;
      const errorMessage = clerkError.errors?.[0]?.message || "Failed to resend code";
      
      Alert.alert("Resend Failed", errorMessage);
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setResendLoading(false);
    }
  };


  useEffect(() => {
    if (code1 && code2 && code3 && code4 && code5 && code6) {
      handleVerification();
    }
  }, [code1, code2, code3, code4, code5, code6]);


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
          {/* IMAGE */}
          <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i3.jpg")}
              style={authStyles.image}
              contentFit="contain"
              transition={300}
            />
          </View>

          {/* TITLE */}
          <Text style={authStyles.title}>Verify Your Email</Text>
          <Text style={authStyles.subtitle}>
            We've sent a 6-digit code to{"\n"}
            <Text style={{ fontWeight: "700", color: colors.primary }}>
              {email}
            </Text>
          </Text>

          {/* FORM */}
          <Animated.View 
            style={[
              authStyles.formContainer,
              { transform: [{ translateX: shakeAnimation }] } as any
            ]}
          >

            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 32,
              gap: 8,
            }}>
              {[
                { ref: input1Ref, value: code1, setter: setCode1, next: input2Ref, prev: null },
                { ref: input2Ref, value: code2, setter: setCode2, next: input3Ref, prev: input1Ref },
                { ref: input3Ref, value: code3, setter: setCode3, next: input4Ref, prev: input2Ref },
                { ref: input4Ref, value: code4, setter: setCode4, next: input5Ref, prev: input3Ref },
                { ref: input5Ref, value: code5, setter: setCode5, next: input6Ref, prev: input4Ref },
                { ref: input6Ref, value: code6, setter: setCode6, next: null, prev: input5Ref },
              ].map((input, index) => (
                <View
                  key={index}
                  style={{
                    flex: 1,
                    height: 60,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: input.value ? colors.primary : colors.border,
                    backgroundColor: colors.background,
                    justifyContent: "center",
                    alignItems: "center",
                    ...Platform.select({
                      ios: {
                        shadowColor: input.value ? colors.primary : colors.shadow,
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: input.value ? 0.2 : 0.05,
                        shadowRadius: 4,
                      },
                      android: {
                        elevation: input.value ? 3 : 1,
                      },
                    }),
                  }}
                >
                  <TextInput
                    ref={input.ref}
                    style={{
                      fontSize: 24,
                      fontWeight: "700",
                      color: colors.text,
                      textAlign: "center",
                      width: "100%",
                    }}
                    value={input.value}
                    onChangeText={(text) => 
                      handleCodeChange(text, index, input.setter, input.next)
                    }
                    onKeyPress={(e) => 
                      handleKeyPress(e, index, input.value, input.prev)
                    }
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    editable={!loading}
                    accessibilityLabel={`Code digit ${index + 1}`}
                  />
                </View>
              ))}
            </View>


            <TouchableOpacity
              style={{
                alignItems: "center",
                marginBottom: 24,
                paddingVertical: 12,
              }}
              onPress={handleResendCode}
              disabled={!canResend || resendLoading}
            >
              {resendLoading ? (
                <ActivityIndicator color={colors.primary} size="small" />
              ) : (
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "600",
                    color: canResend ? colors.primary : colors.textSecondary,
                  }}
                >
                  {canResend
                    ? "Resend Code"
                    : `Resend code in ${countdown}s`}
                </Text>
              )}
            </TouchableOpacity>

            {/* VERIFY BUTTON */}
            <TouchableOpacity
              style={[
                  authStyles.authButton, 
                  loading && authStyles.buttonDisabled,
                {
                  opacity: loading ? 0.7 : 1,
                  backgroundColor: colors.primary,
                },
              ]}
              onPress={handleVerification}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Text style={authStyles.buttonText}>Verify Email</Text>
              )}
            </TouchableOpacity>

            {/* BACK BUTTON */}
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 20,
                paddingVertical: 12,
              }}
              onPress={onBack}
              disabled={loading}
            >
              <Ionicons 
                name="arrow-back" 
                size={20} 
                color={colors.primary} 
                style={{ marginRight: 8 }} 
              />
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "600",
                  color: colors.primary,
                }}
              >
                Back to Sign Up
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default VerifyEmail;