import { StyleSheet, Dimensions } from "react-native";
import { createShadow } from "./shadowUtils";

const { width, height } = Dimensions.get("window");
const isSmallScreen = height < 700;
const isTablet = width > 600;
const isDesktop = width >= 1024;

const HORIZONTAL_PADDING = isDesktop ? 32 : isTablet ? 24 : 16;
const MAX_CONTENT_WIDTH = 1400;

const getNumColumns = () => {
  if (width >= 1400) return 4;
  if (width >= 1024) return 3;
  if (width >= 768) return 3;
  return 2;
};

const numColumns = getNumColumns();
const CARD_GAP = 16;
const effectiveWidth = Math.min(width, MAX_CONTENT_WIDTH);
const cardWidth = Math.floor(
  (effectiveWidth - HORIZONTAL_PADDING * 2 - CARD_GAP * (numColumns - 1)) / numColumns
);

export const createFavoritesStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  contentWrapper: {
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 16,
    paddingBottom: 16,
  },
  
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  

  headerLeft: {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 2,
    marginTop: 50, 
  },
    counterContainerBelow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 2,
    },
  
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    ...createShadow(colors.shadow, { width: 0, height: 2 }, 0.1, 6, 3),
  },
  

  headerRight: {
    alignItems: "flex-end",
    gap: 4,
    marginTop: 2,
  },
  
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.5,
  },
  
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.backgroundSecondary || colors.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    ...createShadow(colors.shadow, { width: 0, height: 1 }, 0.08, 4, 2),
  },
  
  counterText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary || colors.text,
  },
  

  recipesGrid: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingBottom: 24,
  },
  
  row: {
    justifyContent: 'flex-start',
    gap: CARD_GAP,
    marginBottom: CARD_GAP,
  },
  

  recipeCard: {
    width: cardWidth,
    backgroundColor: colors.card,
    borderRadius: 18,
    overflow: "hidden",
    ...createShadow(colors.shadow, { width: 0, height: 4 }, 0.1, 8, 4),
  },
  
  imageContainer: {
    width: cardWidth,
    height: cardWidth * 0.75,
    backgroundColor: colors.backgroundSecondary,
    position: 'relative',
  },
  
  image: {
    width: '100%',
    height: '100%',
  },
  
  recipeMetaOverlay: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    flexDirection: 'row',
    gap: 8,
    zIndex: 2,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: 'center',
  },
  
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    ...createShadow(colors.shadow, { width: 0, height: 2 }, 0.15, 6, 3),
  },
  
  content: {
    padding: 14,
    gap: 6,
  },
  
  recipeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  
  description: {
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 18,
  },
  
  meta: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
    marginTop: 4,
    marginBottom: 4,
  },
  
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  
  metaText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textLight,
  },
  

  errorWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  
  errorTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
    textAlign: "center",
  },
  
  errorMessage: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
    maxWidth: 300,
  },
  
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    ...createShadow(colors.primary, { width: 0, height: 4 }, 0.3, 8, 4),
  },
  
  retryButtonText: {
    color: colors.onPrimary || '#fff',
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export const FAVORITES_CONSTANTS = {
  CARD_WIDTH: cardWidth,
  NUM_COLUMNS: numColumns,
  CARD_GAP: CARD_GAP,
  HORIZONTAL_PADDING: HORIZONTAL_PADDING,
};

export default createFavoritesStyles;