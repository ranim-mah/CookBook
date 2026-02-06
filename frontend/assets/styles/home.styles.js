import { StyleSheet, Dimensions } from "react-native";
import { createShadow } from "./shadowUtils";
import { THEME_CONSTANTS } from "@/constants/colors";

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

const FEATURED_ASPECT_RATIO = 16 / 9;
const featuredHeight = Math.min(
  isSmallScreen ? 200 : 280,
  (effectiveWidth - HORIZONTAL_PADDING * 2) / FEATURED_ASPECT_RATIO
);

export const createHomeStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  contentWrapper: {
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
  },
  
  // Featured Section
  featuredSection: {
    marginTop: 8,
    marginBottom: 20,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  featuredCard: {
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: colors.card,
    ...createShadow(colors.shadow, { width: 0, height: 8 }, 0.15, 12, 8),
  },
  featuredImageContainer: {
    position: "relative",
    height: featuredHeight,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "space-between",
    padding: 16,
    zIndex: 2,
  },
  featuredTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
  },
  featuredContentBottom: {
    width: '100%',
    marginTop: 'auto',
    gap: 10,
  },
  featuredBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    gap: 6,
    ...createShadow(colors.shadow, { width: 0, height: 2 }, 0.2, 6, 3),
  },
  featuredBadgeText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  featuredContent: {
    gap: 8,
  },
  featuredTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.white,
    lineHeight: 32,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
    marginBottom: 10,
  },
  featuredMetaContainer: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "nowrap",
    alignItems: "center",
  },
  featuredMetaBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
    backdropFilter: "blur(10px)",
    flexShrink: 0,
  },
  featuredMetaText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "600",
    flexShrink: 0,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    flexShrink: 0,
  },
  metaText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "600",
    flexShrink: 0,
  },

  // Category Filter
  categoryFilterContainer: {
    marginVertical: 20,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  categoryFilterScrollContent: {
    gap: 16,
  },
  categoryButton: {
    alignItems: "center",
    width: 90,
  },
  categoryImageWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: "hidden",
    marginBottom: 8,
    borderWidth: 3,
    borderColor: "transparent",
  },
  categoryImageWrapperSelected: {
    borderColor: colors.primary,
    ...createShadow(colors.primary, { width: 0, height: 4 }, 0.3, 8, 4),
  },
  categoryImage: {
    width: "100%",
    height: "100%",
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
  },
  selectedCategoryText: {
    color: colors.primary,
    fontWeight: "700",
  },

  // Recipes Section
  recipesSection: {
    paddingHorizontal: HORIZONTAL_PADDING,
    marginTop: 8,
  },
  sectionHeader: {
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: "center",
    fontWeight: "500",
  },
 
  // Grid des recettes
  recipesGrid: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'flex-start',
    gap: CARD_GAP,
    marginBottom: CARD_GAP,
  },

  // Carte de recette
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
  // Metadata overlay sur l'image de la carte de recette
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
    flexWrap: 'nowrap',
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
  title: {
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

  // Empty State
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: "dashed",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
    textAlign: "center",
  },
  emptyDescription: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 260,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    gap: 8,
    marginTop: 20,
    ...createShadow(colors.primary, { width: 0, height: 4 }, 0.3, 8, 4),
  },
  retryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export const HOME_CONSTANTS = {
  CARD_WIDTH: cardWidth,
  NUM_COLUMNS: numColumns,
  CARD_GAP: CARD_GAP,
  HORIZONTAL_PADDING: HORIZONTAL_PADDING,
  FEATURED_HEIGHT: featuredHeight,
  ANIMATION_DURATION: THEME_CONSTANTS?.animation?.normal || 200,
};

export default createHomeStyles;