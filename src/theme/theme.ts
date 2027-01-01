/**
 * Centralized theme configuration.
 * All colours, typography, spacing, radii, shadows, and layout constants
 * live here so the entire app shares one consistent visual system.
 */

export const theme = {
  colors: {
    // Surfaces & backgrounds
    screenBackground: '#EEF2FF',
    accentBand: '#3730A3',
    accentBandSecondary: '#4F46E5',
    cardSurface: '#FFFFFF',
    subtleSurface: '#F8FAFC',

    // Borders & dividers
    border: '#E2E8F0',
    avatarRing: '#FFFFFF',
    avatarShadowTint: '#312E81',

    // Text (WCAG AA+ contrast on white & subtle surfaces)
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#64748B',
    textOnPrimary: '#FFFFFF',

    // Interactive / brand accents
    primary: '#4338CA',
    primaryPressed: '#312E81',
    linkedIn: '#0A66C2',
    linkedInPressed: '#004182',

    // Skill chips
    chipBackground: '#EEF2FF',
    chipBorder: '#C7D2FE',
    chipText: '#3730A3',

    // Status dot
    statusDot: '#10B981',
  },

  fontSizes: {
    caption: 12,
    chip: 13,
    body: 15,
    button: 15,
    role: 15,
    sectionLabel: 12,
    name: 26,
    nameCompact: 23,
  },

  lineHeights: {
    caption: 17,
    chip: 18,
    body: 23,
    button: 20,
    role: 21,
    sectionLabel: 16,
    name: 32,
    nameCompact: 29,
  },

  fontWeights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  radii: {
    chip: 999,
    button: 14,
    card: 24,
    avatar: 999,
    statusBadge: 999,
  },

  layout: {
    maxCardWidthPortrait: 440,
    maxCardWidthLandscape: 780,
    avatarSizePortrait: 112,
    avatarSizeLandscape: 108,
    avatarRingWidth: 4,
    headerBannerHeight: 96,
    touchTargetMinHeight: 50,
    landscapeBreakpointWidth: 560,
    stackButtonsFontScale: 1.3,
    stackButtonsWidth: 360,
    landscapeLeftColumnWidth: 230,
  },

  shadows: {
    card: {
      shadowColor: '#1E1B4B',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 24,
      elevation: 8,
    },
    avatar: {
      shadowColor: '#312E81',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.18,
      shadowRadius: 12,
      elevation: 6,
    },
    button: {
      shadowColor: '#1E1B4B',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
      elevation: 3,
    },
  },
} as const;

export type AppTheme = typeof theme;
