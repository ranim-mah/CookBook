import { THEME_CONSTANTS } from '@/constants/colors';
import { StyleSheet, Platform } from "react-native";
import { Dimensions as RNDimensions } from 'react-native';
const Dimensions = typeof global !== 'undefined' && global.Dimensions ? global.Dimensions : RNDimensions;
const { width, height } = Dimensions.get('window');
const isSmallScreen = height < 700;
const isTablet = width > 600;
const isDesktop = width >= 1024;
const isLargeDesktop = width >= 1440;


const HORIZONTAL_PADDING = isLargeDesktop ? 48 : isDesktop ? 32 : isTablet ? 24 : 16;

const MAX_CONTENT_WIDTH = 1400;

const CARD_MIN_WIDTH = 160;
const CARD_GAP = 16;

export const createSearchStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  contentWrapper: {
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
  },

  searchSection: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: Platform.OS === "ios" ? 60 : 16,
    paddingBottom: 12,
    backgroundColor: colors.background,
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

  searchHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  searchTitle: {
    fontSize: isSmallScreen ? 26 : isTablet ? 32 : 28,
    fontWeight: "800",
    color: colors.text,
    flex: 1,
    letterSpacing: -0.5,
  },

  viewModeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    marginLeft: 12,
  },

  viewModeButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: colors.borderRadiusLg || 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    minHeight: 52,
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

  searchContainerFocused: {
    borderColor: colors.primary,
    borderWidth: 2,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  searchIcon: {
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 12,
  },

  searchInputPlaceholder: {
    color: colors.placeholder,
  },

  searchActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.gray200,
    justifyContent: "center",
    alignItems: "center",
  },

  clearButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.9 }],
  },

  // Filter buttons
  filterContainer: {
    flexDirection: "row",
    marginTop: 12,
    gap: 8,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: THEME_CONSTANTS.borderRadius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.primary,
    gap: 4,
  },

  filterButtonActive: {
    backgroundColor: colors.primary,
  },

  filterButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },

  filterButtonTextActive: {
    color: colors.white,
  },

  voiceButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  voiceButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },

  voiceButtonActive: {
    backgroundColor: colors.error,
  },

  searchLoadingIndicator: {
    marginRight: 8,
  },


  suggestionsContainer: {
    backgroundColor: colors.card,
    borderRadius: THEME_CONSTANTS.borderRadius.md,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.border,
    maxHeight: 300,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },

  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  suggestionItemLast: {
    borderBottomWidth: 0,
  },

  suggestionItemPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  suggestionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  suggestionContent: {
    flex: 1,
  },

  suggestionText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "500",
  },

  suggestionHighlight: {
    fontWeight: "700",
    color: colors.primary,
  },

  suggestionMeta: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },

  suggestionAction: {
    padding: 8,
  },


  recentSearchesSection: {
    marginTop: 20,
  },

  recentSearchesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  recentSearchesTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },

  clearHistoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  clearHistoryButtonPressed: {
    opacity: 0.7,
  },

  clearHistoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.error || colors.primary,
  },

  recentSearchesList: {
    gap: 8,
  },

  recentSearchItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: THEME_CONSTANTS.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  recentSearchItemPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  recentSearchIcon: {
    marginRight: 12,
  },

  recentSearchText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    fontWeight: "500",
  },

  removeRecentButton: {
    padding: 6,
  },

  removeRecentButtonPressed: {
    opacity: 0.5,
  },


  trendingSection: {
    marginTop: 20,
  },

  trendingSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
  },

  trendingScrollContent: {
    paddingRight: HORIZONTAL_PADDING,
  },

  trendingChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 10,
    gap: 6,
  },

  trendingChipPressed: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  trendingChipText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },

  trendingChipTextPressed: {
    color: colors.white,
  },

  trendingBadge: {
    backgroundColor: colors.error || colors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },

  trendingBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.white,
  },


  filtersSection: {
    marginTop: 20,
  },

  filtersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  filtersTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },

  advancedFiltersButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },

  advancedFiltersButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  advancedFiltersButtonPressed: {
    opacity: 0.8,
  },

  advancedFiltersText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },

  advancedFiltersTextActive: {
    color: colors.white,
  },

  filtersBadge: {
    backgroundColor: colors.error || colors.primary,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
  },

  filtersBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.white,
  },

  quickFiltersScrollContent: {
    paddingRight: HORIZONTAL_PADDING,
  },

  quickFilterButton: {
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: 10,
    minHeight: 44,
    justifyContent: "center",
  },

  activeQuickFilter: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  quickFilterPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  quickFilterText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },

  activeQuickFilterText: {
    color: colors.white,
  },


  activeFiltersSection: {
    marginTop: 16,
  },

  activeFiltersScrollContent: {
    paddingRight: HORIZONTAL_PADDING,
  },

  activeFilterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primaryLight || colors.primary + "20",
    paddingLeft: 14,
    paddingRight: 10,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    gap: 8,
  },

  activeFilterText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  removeFilterButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  removeFilterButtonPressed: {
    opacity: 0.7,
  },

  clearAllFiltersButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },

  clearAllFiltersText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },


  resultsSection: {
    flex: 1,
    paddingHorizontal: HORIZONTAL_PADDING,
    marginTop: 8,
  },

  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 16,
  },

  resultsLeft: {
    flex: 1,
  },

  resultsTitle: {
    fontSize: isSmallScreen ? 18 : 20,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.3,
  },

  resultsCount: {
    fontSize: 13,
    color: colors.textLight,
    fontWeight: "500",
    marginTop: 4,
  },

  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },

  sortButtonPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  sortButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },


  didYouMeanContainer: {
    backgroundColor: colors.infoLight || colors.primary + "10",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: THEME_CONSTANTS.borderRadius.md,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: colors.info || colors.primary,
  },

  didYouMeanText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 6,
  },

  didYouMeanSuggestion: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
  },


  recipesGrid: {
    gap: CARD_GAP,
    paddingBottom: 32,
  },

  row: {
    justifyContent: 'flex-start',
    gap: CARD_GAP,
    marginBottom: CARD_GAP,
  },

  recipesList: {
    gap: 12,
    paddingBottom: 32,
  },


  recipeListItem: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: THEME_CONSTANTS.borderRadius.lg,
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

  recipeListItemPressed: {
    opacity: 0.95,
  },

  recipeListImage: {
    width: 100,
    height: 100,
    backgroundColor: colors.gray200,
  },

  recipeListContent: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },

  recipeListTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6,
  },

  recipeListMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  recipeListMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  recipeListMetaText: {
    fontSize: 12,
    color: colors.textLight,
    fontWeight: "600",
  },


  skeletonContainer: {
    gap: CARD_GAP,
  },

  skeletonCard: {
    flex: 1,
    aspectRatio: 0.77,
    backgroundColor: colors.gray200,
    borderRadius: THEME_CONSTANTS.borderRadius.lg,
  },

  skeletonListItem: {
    flexDirection: "row",
    height: 100,
    backgroundColor: colors.card,
    borderRadius: THEME_CONSTANTS.borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },

  skeletonListImage: {
    width: 100,
    height: 100,
    backgroundColor: colors.gray200,
  },

  skeletonListContent: {
    flex: 1,
    padding: 12,
    gap: 8,
  },

  skeletonLine: {
    height: 12,
    backgroundColor: colors.gray200,
    borderRadius: 6,
  },

  skeletonLineShort: {
    width: "60%",
  },


  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: isSmallScreen ? 48 : 64,
    paddingHorizontal: 32,
  },

  emptyIconContainer: {
    width: isSmallScreen ? 100 : 120,
    height: isSmallScreen ? 100 : 120,
    borderRadius: isSmallScreen ? 50 : 60,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: "dashed",
  },

  emptyTitle: {
    fontSize: isSmallScreen ? 20 : 24,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 10,
    textAlign: "center",
    letterSpacing: -0.5,
  },

  emptyDescription: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
    maxWidth: 280,
  },

  emptySuggestions: {
    marginTop: 16,
    gap: 8,
  },

  emptySuggestionText: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 20,
  },

  emptyActionButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 24,
    marginTop: 8,
  },

  emptyActionButtonPressed: {
    opacity: 0.8,
  },

  emptyActionButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.white,
  },

 
  noSearchYetContainer: {
    flex: 1,
    paddingTop: 40,
  },

  noSearchYetTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 16,
    paddingHorizontal: HORIZONTAL_PADDING,
  },

  popularRecipesSection: {
    marginTop: 20,
  },

  popularRecipesSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
    paddingHorizontal: HORIZONTAL_PADDING,
  },

  popularRecipesGrid: {
    paddingHorizontal: HORIZONTAL_PADDING,
    gap: CARD_GAP,
  },


  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 64,
  },

  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: colors.textLight,
    fontWeight: "600",
  },

  infiniteLoadingContainer: {
    paddingVertical: 20,
    alignItems: "center",
  },


  filterModal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },

  filterModalContent: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 34 : 24,
    maxHeight: height * 0.85,
  },

  filterModalHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.gray300,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },

  filterModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  filterModalTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },

  filterModalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
  },

  filterModalBody: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  filterGroup: {
    marginBottom: 24,
  },

  filterGroupTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
  },

  filterOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  filterOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },

  filterOptionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  filterOptionText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },

  filterOptionTextActive: {
    color: colors.white,
  },


  rangeSliderContainer: {
    marginBottom: 20,
  },

  rangeSliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  rangeSliderLabel: {
    fontSize: 13,
    color: colors.textLight,
    fontWeight: "600",
  },

  rangeSliderValue: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "700",
  },

  filterModalFooter: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  filterModalResetButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
  },

  filterModalResetButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },

  filterModalApplyButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: "center",
  },

  filterModalApplyButtonPressed: {
    opacity: 0.9,
  },

  filterModalApplyButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.white,
  },


  sortModal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },

  sortModalContent: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 34 : 24,
  },

  sortModalHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.gray300,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },

  sortModalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  sortOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  sortOptionLast: {
    borderBottomWidth: 0,
  },

  sortOptionPressed: {
    backgroundColor: colors.backgroundSecondary,
  },

  sortOptionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  sortOptionIconActive: {
    backgroundColor: colors.primaryLight || colors.primary + "20",
  },

  sortOptionContent: {
    flex: 1,
  },

  sortOptionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },

  sortOptionTitleActive: {
    fontWeight: "700",
    color: colors.primary,
  },

  sortOptionDescription: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },

  sortOptionCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 64,
  },

  errorTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginTop: 24,
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: -0.5,
  },

  errorMessage: {
    fontSize: 15,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
    maxWidth: 280,
  },

  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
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

  retryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },


});


export const SEARCH_CONSTANTS = {
  CARD_GAP: CARD_GAP,
  HORIZONTAL_PADDING: HORIZONTAL_PADDING,
  ANIMATION_DURATION: THEME_CONSTANTS.animation.normal,
};

export default createSearchStyles;