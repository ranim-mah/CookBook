import { Platform } from "react-native";


/**
 
  @param {string} shadowColor 
  @param {object} shadowOffset 
  @param {number} shadowOpacity 
  @param {number} shadowRadius 
  @returns {string}
 */
export function shadowToBoxShadow(shadowColor, shadowOffset, shadowOpacity, shadowRadius) {
  let rgbaColor = shadowColor;
  if (typeof shadowColor === 'string' && shadowColor.startsWith('#')) {
    const hex = shadowColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    rgbaColor = `rgba(${r}, ${g}, ${b}, ${shadowOpacity})`;
  } else if (typeof shadowColor === 'string' && shadowColor.startsWith('rgb')) {
    rgbaColor = shadowColor.replace(')', `, ${shadowOpacity})`);
  } else {
    rgbaColor = shadowColor;
  }
  return `${shadowOffset?.width || 0}px ${shadowOffset?.height || 0}px ${shadowRadius || 0}px ${rgbaColor}`;
}

/**
 
  @param {string} shadowColor 
  @param {object} shadowOffset 
  @param {number} shadowOpacity 
  @param {number} shadowRadius 
  @param {number} elevation 
  @returns {object}
 */
export function createShadow(shadowColor, shadowOffset, shadowOpacity, shadowRadius, elevation = 1) {
  return Platform.select({
    web: {
      boxShadow: shadowToBoxShadow(shadowColor, shadowOffset, shadowOpacity, shadowRadius),
    },
    ios: {
      shadowColor,
      shadowOffset,
      shadowOpacity,
      shadowRadius,
    },
    android: {
      elevation,
    },
    default: {
      shadowColor,
      shadowOffset,
      shadowOpacity,
      shadowRadius,
    },
  });
}
