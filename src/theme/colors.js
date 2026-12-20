import { Platform, StatusBar } from 'react-native';

// Industrial design system — deep navy, industrial blue, white surfaces,
// light grey backgrounds, green/amber/red status colors.
export const COLORS = {
  // Backgrounds
  background: '#0A1118',        // deep navy
  surface: '#121A22',           // elevated surface
  card: '#16202A',              // card surface
  cardHover: '#1E2A36',
  backgroundLight: '#F4F6F8',   // light grey

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#9AA7B4',
  textHint: '#6B7A88',
  textOnPrimary: '#FFFFFF',
  textDark: '#0B1118',
  divider: '#2A343E',
  disabled: '#4A5A68',

  // Brand
  primary: '#0F2A43',           // industrial blue / deep navy
  primaryLight: '#2E86AB',
  primaryDark: '#081B26',

  // Status semantics
  success: '#1B9E55',           // green — completed / normal
  successBg: '#E7F6EE',
  successText: '#14532D',
  warning: '#D9A000',           // amber — pending / warning
  warningBg: '#FFF7E0',
  warningText: '#6B4A0E',
  error: '#D32F2F',             // red — breakdown / critical
  errorBg: '#FDECEA',
  errorText: '#7F1D1D',
  info: '#2E86AB',              // blue — info

  // Utility
  white: '#FFFFFF',
  black: '#000000',
  shadow: 'rgba(0,0,0,0.35)',
};

export const STATUS_COLORS = {
  completed: COLORS.success,
  pending: COLORS.warning,
  warning: COLORS.warning,
  breakdown: COLORS.error,
  critical: COLORS.error,
  normal: COLORS.success,
  verified: COLORS.success,
  open: COLORS.warning,
  closed: COLORS.success,
  overdue: COLORS.error,
  offline: COLORS.textSecondary,
  online: COLORS.success,
  syncing: COLORS.primaryLight,
  syncFailed: COLORS.error,
};

export const SPACING = { xs: 6, s: 12, m: 16, l: 24, xl: 32 };
export const RADIUS = { s: 8, m: 12, l: 16, pill: 999 };
export const TEXT = {
  xs: 12,
  s: 14,
  m: 16,
  l: 18,
  xl: 22,
  xxl: 28,
  huge: 36,
  bold: '700',
  semibold: '600',
  regular: '400',
  medium: '500',
};

// Status bar color helpers for Android
export function setStatusBar(color = COLORS.primary, style = 'light-content') {
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor(color);
    StatusBar.setBarStyle(style);
  }
}

export default COLORS;
