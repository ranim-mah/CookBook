import { StyleSheet, Dimensions, Platform } from "react-native";
import { createShadow } from "./shadowUtils";

const { height, width } = Dimensions.get("window");
const isSmallScreen = height < 700;
const isTablet = width > 600;
const isDesktop = width > 1024;

export const createAuthStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: isDesktop ? 0 : isSmallScreen ? 16 : isTablet ? 48 : 24,
    paddingTop: isDesktop ? 0 : isSmallScreen ? 20 : 40,
    paddingBottom: 20,
  },

 
  contentRow: {
    flex: 1,
    flexDirection: isDesktop ? "row" : "column",
    backgroundColor: colors.background,
  },

  imageSection: {
    flex: isDesktop ? 1 : 0,
    backgroundColor: isDesktop ? colors.primary : colors.background,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: isDesktop ? 0 : isSmallScreen ? 16 : 24,
  },

  sideImage: {
    width: isDesktop ? "100%" : 140,
    height: isDesktop ? "100%" : 140,
    borderRadius: isDesktop ? 0 : 70,
    borderWidth: isDesktop ? 0 : 4,
    borderColor: colors.white,
    resizeMode: isDesktop ? "cover" : "cover",
    ...(!isDesktop && createShadow(colors.black, { width: 0, height: 4 }, 0.15, 12, 8)),
  },

  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    padding: 40,
    backgroundColor: colors.overlay || "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
    display: isDesktop ? "flex" : "none",
  },

  overlayTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.white,
    marginBottom: 8,
    letterSpacing: -0.5,
  },

  overlaySubtitle: {
    fontSize: 16,
    color: colors.white,
    lineHeight: 24,
  },

  formSection: {
    flex: isDesktop ? 1 : 0,
    paddingHorizontal: isDesktop ? 40 : isSmallScreen ? 16 : isTablet ? 48 : 24,
    paddingTop: isDesktop ? 40 : isSmallScreen ? 20 : 32,
    paddingBottom: 20,
    backgroundColor: colors.background,
  },

  imageContainer: {
    maxHeight: height * 0.3,
    minHeight: isSmallScreen ? 150 : 200,
    marginBottom: isSmallScreen ? 20 : 30,
    justifyContent: "center",
    alignItems: "center",
    display: isDesktop ? "none" : "flex",
  },

  image: {
    width: "100%",
    height: "100%",
    maxWidth: 320,
    maxHeight: 320,
    resizeMode: "contain",
  },
  title: {
    fontSize: isSmallScreen ? 24 : isTablet ? 32 : 28,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
    marginBottom: 8, 
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: isSmallScreen ? 14 : 16,
    color: colors.textLight,
    textAlign: "center",
    marginBottom: isSmallScreen ? 20 : 30,
    lineHeight: 24,
    paddingHorizontal: isTablet ? 40 : 0,
  },
  formContainer: {
    flex: 1,
    maxWidth: isTablet ? 500 : "100%",
    width: "100%",
    alignSelf: "center",
  },
  inputContainer: {
    marginBottom: 16,
    position: "relative",
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 8,
  },


  textInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    minHeight: 56,
    paddingHorizontal: 16,
    ...createShadow(colors.black, { width: 0, height: 1 }, 0.05, 2, 1),
  },


  textInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 12,
    minHeight: 48,
  },


  inputIcon: {
    marginRight: 12,
  },

  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 2,
    ...createShadow(colors.primary, { width: 0, height: 2 }, 0.1, 4, 2),
  },
  inputError: {
    borderColor: colors.error || "#EF4444",
    borderWidth: 2,
  },
  errorText: {
    color: colors.error || "#EF4444",
    fontSize: 13,
    marginTop: 6,
    marginLeft: 4,
    fontWeight: "500",
  },
  eyeButton: {
    padding: 8,
    minWidth: 44,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginLeft: 4,
  },
  eyeButtonPressed: {
    backgroundColor: colors.border || "rgba(0,0,0,0.05)",
  },
  authButton: {
    backgroundColor: colors.primary,
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: isSmallScreen ? 16 : 24,
    marginBottom: isSmallScreen ? 20 : 30,
    minHeight: 56,
    justifyContent: "center",
    alignItems: "center",
    ...createShadow(colors.primary, { width: 0, height: 4 }, 0.3, 8, 4),
  },
  authButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    opacity: 0.5,
    ...Platform.select({
      web: { boxShadow: "0px 0px 0px rgba(0, 0, 0, 0.1)" },
      ios: { shadowOpacity: 0.1 },
      android: { elevation: 0 },
    }),
  },


  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.white,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  loadingIndicator: {
    marginLeft: 8,
  },
  linkContainer: {
    alignItems: "center",
    paddingBottom: 20,
    paddingTop: 10,
  },
  linkText: {
    fontSize: 15,
    color: colors.textLight,
    textAlign: "center",
  },
  link: {
    color: colors.primary,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: isSmallScreen ? 20 : 30,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border || "#E5E7EB",
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: colors.textLight,
    fontWeight: "500",
  },
  socialButtonsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white || "#FFFFFF",
    minHeight: 52,
  },
  socialButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    marginLeft: 10,
  },
  forgotPasswordContainer: {
    alignItems: "flex-end",
    marginTop: -8,
    marginBottom: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.textLight,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  successContainer: {
    backgroundColor: colors.success || "#10B981",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  successText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 12,
    flex: 1,
  },
});

export const AUTH_CONSTANTS = {
  INPUT_HEIGHT: 56,
  BUTTON_HEIGHT: 56,
  SPACING: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  ANIMATION_DURATION: 200,
};

export default createAuthStyles;