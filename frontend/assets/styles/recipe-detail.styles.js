
import { StyleSheet, Dimensions, Platform } from "react-native";


const { width, height } = Dimensions.get("window");
const isSmallScreen = height < 700;
const isTablet = width > 600;

const HEADER_MAX_HEIGHT = isSmallScreen ? 300 : isTablet ? 450 : 380;
const HEADER_MIN_HEIGHT = Platform.OS === "ios" ? 90 : 70;
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

export const createRecipeDetailStyles = (colors) => StyleSheet.create({
    headerImage: {
      width: '108%', // un peu plus large que le conteneur
      alignSelf: 'center',
      height: 230,
      borderRadius: 20,
      marginBottom: 12,
      resizeMode: 'cover',
      backgroundColor: colors.card,
    },
    titleSection: {
      marginTop: 16,
      marginBottom: 12,
      paddingHorizontal: 8,
    },
    badgeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8,
    },
    categoryBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primaryLight || colors.primary + '20',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 6,
      marginRight: 8,
    },

    countryBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 6,
      marginRight: 8,
      borderWidth: 1,
      borderColor: '#e0e0e0',
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 2,
      shadowOffset: { width: 0, height: 1 },
      elevation: 2,
    },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 100,
  },

  headerContainer: {
    height: HEADER_MAX_HEIGHT,
    position: "relative",
    overflow: "hidden",
  },


  favoriteButton: {
    position: "absolute",
    top: Platform.OS === "ios" ? 50 : 40,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: colors.shadow || "#000",
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 5,
  },

  categoryText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  difficultyText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: "700",
  },

  recipeTitle: {
    fontSize: isSmallScreen ? 26 : isTablet ? 36 : 32,
    fontWeight: "800",
    color: colors.white,
    marginBottom: 10,
    letterSpacing: -0.5,
    lineHeight: isSmallScreen ? 32 : 40,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },

  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  authorAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },

  authorText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },

  ratingText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  reviewsText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },


  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: HEADER_MIN_HEIGHT,
    backgroundColor: colors.background,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 40 : 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    zIndex: 1000,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  stickyHeaderButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  stickyHeaderTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginHorizontal: 12,
  },


  contentSection: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },


  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },

  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: isSmallScreen ? 14 : 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: isSmallScreen ? 90 : 100,
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  statCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  statIconContainer: {
    width: isSmallScreen ? 36 : 40,
    height: isSmallScreen ? 36 : 40,
    borderRadius: isSmallScreen ? 18 : 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  statValue: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 4,
    letterSpacing: -0.3,
  },

  statLabel: {
    fontSize: 11,
    color: colors.textLight,
    textAlign: "center",
    fontWeight: "600",
  },


  servingsAdjuster: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  servingsAdjusterContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  servingsLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },

  servingsControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  servingsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  servingsButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.9 }],
  },

  servingsButtonDisabled: {
    opacity: 0.3,
  },

  servingsValue: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    minWidth: 30,
    textAlign: "center",
  },


  sectionContainer: {
    marginBottom: 32,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },

  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: isSmallScreen ? 20 : 22,
    fontWeight: "800",
    color: colors.text,
    flex: 1,
    letterSpacing: -0.5,
  },

  countBadge: {
    backgroundColor: colors.primaryLight || colors.primary + "20",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },

  countText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },

  sectionAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },

  sectionActionPressed: {
    opacity: 0.7,
  },

  sectionActionText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },


  videoCard: {
    height: (width - 32) * 9 / 16, 
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    position: "relative",
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  webview: {
    flex: 1,
    backgroundColor: colors.gray900,
  },

  videoPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.gray200,
  },

  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },

  playButtonPressed: {
    transform: [{ scale: 0.9 }],
  },


  ingredientsGrid: {
    gap: 10,
  },

  ingredientCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  ingredientCardPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  ingredientCardChecked: {
    backgroundColor: colors.successLight || colors.primary + "10",
    borderColor: colors.success || colors.primary,
  },

  checkboxContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
  },

  checkboxChecked: {
    backgroundColor: colors.success || colors.primary,
    borderColor: colors.success || colors.primary,
  },

  ingredientContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  ingredientAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
    minWidth: 50,
  },

  ingredientText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    lineHeight: 20,
    fontWeight: "500",
  },

  ingredientTextChecked: {
    textDecorationLine: "line-through",
    color: colors.textLight,
  },


  instructionsContainer: {
    gap: 16,
  },

  instructionCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  instructionCardPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  instructionCardCompleted: {
    backgroundColor: colors.successLight || colors.primary + "10",
    borderColor: colors.success || colors.primary,
  },

  instructionHeader: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 12,
  },

  stepIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  stepIndicatorCompleted: {
    backgroundColor: colors.success || colors.primary,
  },

  stepNumber: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "800",
  },

  instructionContent: {
    flex: 1,
  },

  stepLabelTop: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 6,
  },

  instructionText: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 24,
    fontWeight: "500",
  },

  instructionTextCompleted: {
    color: colors.textLight,
  },

  instructionFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.backgroundSecondary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },

  timerText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "700",
  },

  completeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  completeButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },

  completeButtonCompleted: {
    backgroundColor: colors.success || colors.primary,
  },

  completeButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.white,
  },


  nutritionCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  nutritionGrid: {
    gap: 12,
  },

  nutritionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  nutritionRowLast: {
    borderBottomWidth: 0,
  },

  nutritionLabel: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "600",
    flex: 1,
  },

  nutritionValue: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "700",
  },

  nutritionUnit: {
    fontSize: 12,
    color: colors.textLight,
    marginLeft: 4,
    fontWeight: "500",
  },

  caloriesHighlight: {
    backgroundColor: colors.primaryLight || colors.primary + "20",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  caloriesValue: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
  },


  reviewsCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  reviewsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  reviewsRatingContainer: {
    alignItems: "center",
  },

  reviewsRatingValue: {
    fontSize: 36,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -1,
  },

  reviewsStars: {
    flexDirection: "row",
    gap: 4,
    marginVertical: 8,
  },

  reviewsCount: {
    fontSize: 13,
    color: colors.textLight,
    fontWeight: "500",
  },

  reviewsDistribution: {
    flex: 1,
    marginLeft: 20,
  },

  ratingBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },

  ratingBarLabel: {
    fontSize: 12,
    color: colors.textLight,
    width: 20,
    fontWeight: "600",
  },

  ratingBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: colors.gray200,
    borderRadius: 3,
    overflow: "hidden",
  },

  ratingBarFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },

  ratingBarCount: {
    fontSize: 11,
    color: colors.textLight,
    width: 30,
    textAlign: "right",
    fontWeight: "500",
  },

  reviewItem: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: 16,
  },

  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray300,
    marginRight: 10,
  },

  reviewAuthorInfo: {
    flex: 1,
  },

  reviewAuthor: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 2,
  },

  reviewDate: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: "500",
  },

  reviewStars: {
    flexDirection: "row",
    gap: 2,
  },

  reviewText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },

  seeAllReviewsButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: colors.backgroundSecondary,
    alignItems: "center",
  },

  seeAllReviewsText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },


  relatedRecipesSection: {
    marginBottom: 24,
  },

  relatedRecipesScroll: {
    paddingLeft: 16,
  },

  relatedRecipeCard: {
    width: 200,
    backgroundColor: colors.card,
    borderRadius: 16,
    marginRight: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  relatedRecipeCardPressed: {
    opacity: 0.9,
  },

  relatedRecipeImage: {
    width: "100%",
    height: 120,
    backgroundColor: colors.gray200,
  },

  relatedRecipeInfo: {
    padding: 12,
  },

  relatedRecipeTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6,
  },

  relatedRecipeMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  relatedRecipeMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  relatedRecipeMetaText: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: "600",
  },


  actionButtonsContainer: {
    gap: 12,
    marginTop: 24,
  },

  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  primaryButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.primary,
    gap: 10,
  },

  secondaryButtonPressed: {
    backgroundColor: colors.backgroundSecondary,
    opacity: 0.8,
  },

  secondaryButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "700",
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },

  iconButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },

  iconButtonPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  iconButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },


  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },

  errorContent: {
    alignItems: "center",
    maxWidth: 300,
  },

  errorIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.errorLight || "#FED7D7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  errorTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    marginBottom:12,
    textAlign: "center",
  },
  errorDescription: {

fontSize: 15,
color: colors.textLight,
textAlign: "center",
lineHeight: 22,
marginBottom: 32,
},
errorButton: {
backgroundColor: colors.primary,
paddingHorizontal: 32,
paddingVertical: 16,
borderRadius: 24,
minWidth: 200,
},
errorButtonPressed: {
opacity: 0.8,
},
errorButtonText: {
color: colors.white,
fontSize: 16,
fontWeight: "700",
textAlign: "center",
},

skeletonHeader: {
height: HEADER_MAX_HEIGHT,
backgroundColor: colors.gray200,
},
skeletonContent: {
padding: 16,
gap: 20,
},
skeletonStats: {
flexDirection: "row",
gap: 12,
},
skeletonStat: {
flex: 1,
height: 100,
backgroundColor: colors.gray200,
borderRadius: 20,
},
skeletonSection: {
gap: 12,
},
skeletonTitle: {
width: 150,
height: 24,
backgroundColor: colors.gray200,
borderRadius: 12,
},
skeletonCard: {
height: 80,
backgroundColor: colors.gray200,
borderRadius: 16,
},
skeletonLine: {
height: 12,
backgroundColor: colors.gray200,
borderRadius: 6,
marginBottom: 8,
},
skeletonLineShort: {
width: "60%",
},

sectionDivider: {
height: 1,
backgroundColor: colors.border,
marginVertical: 24,
},
});

