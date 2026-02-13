export const COLORS = {
  // Backgrounds
  primary: '#000000',
  surface1: '#121212',
  surface2: '#1E1E1E',
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#B3B3B3',
  textMuted: '#808080',
  
  // Accent (20% max usage)
  accent: '#00D4FF',
  accentDim: 'rgba(0, 212, 255, 0.1)',
  accentGlow: 'rgba(0, 212, 255, 0.3)',
  
  // Status
  success: '#00C853',
  error: '#FF4D4F',
  warning: '#FFB300',
  
  // Dividers
  divider: 'rgba(255, 255, 255, 0.06)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const TYPOGRAPHY = {
  // Font Families
  primary: 'Cairo',
  secondary: 'Poppins',
  
  // Sizes
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 18,
  body: 16,
  small: 14,
  tiny: 12,
  
  // Weights
  regular: '400',
  medium: '500',
  bold: '700',
  extraBold: '800',
  
  // Line Height
  lineHeight: 1.4,
};

export const ANIMATION = {
  buttonPress: 150,
  pageTransition: 250,
  loader: 800,
};

export const LAYOUT = {
  minTouchTarget: 44,
  screenPadding: 16,
  borderRadius: 12,
  borderRadiusSmall: 8,
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
