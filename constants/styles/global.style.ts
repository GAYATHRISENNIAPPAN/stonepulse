// ─────────────────────────────────────────────
// GlobalStyles.ts — Palette Aligned Version
// ─────────────────────────────────────────────

import { StyleSheet } from 'react-native';
import { Colors, FontFamily, Typography } from '../theme';

export const GlobalStyles = StyleSheet.create({

  // ─── Layout ──────────────────────────────────

  screen: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
  },

  screenPadded: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },

  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // ─── Typography ──────────────────────────────

  title: {
    ...Typography.title,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 18,
  },

  bodyText: {
    ...Typography.body,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginTop: 18,
  },

  text: {
    fontFamily: FontFamily.regular,
    color: Colors.textPrimary,
  },

  textSecondary: {
    fontFamily: FontFamily.regular,
    color: Colors.textSecondary,
  },

  // ─── Buttons ─────────────────────────────────

  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    alignItems: 'center',
  },

  primaryButtonText: {
    ...Typography.button,
    color: Colors.white,
  },

  secondaryButton: {
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    alignItems: 'center',
  },

  secondaryButtonText: {
    ...Typography.button,
    color: Colors.white,
  },

  outlineButton: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  outlineButtonText: {
    ...Typography.button,
    color: Colors.primary,
  },

  textButtonText: {
    ...Typography.button,
    color: Colors.primary,
  },

  buttonDisabled: {
    opacity: 0.45,
  },

  buttonText: {
    fontFamily: FontFamily.semiBold,
  },

  // ─── Cards ───────────────────────────────────

  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 20,
    elevation: 4,
  },

  // Muted version using SAME palette (no external color)
  cardMuted: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 12,
  },

  // ─── Inputs ──────────────────────────────────

  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    ...Typography.body,
    color: Colors.textPrimary,
  },

  inputFocused: {
    borderColor: Colors.primary,
    elevation: 2,
  },

  // ─── Badges ──────────────────────────────────

  badgePrimary: {
    backgroundColor: Colors.primary,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
  },

  badgeSecondary: {
    backgroundColor: Colors.secondary,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 11,
    fontFamily: FontFamily.semiBold,
    color: Colors.textPrimary,
  },

  // ─── Pagination ──────────────────────────────

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.border,
  },

  activeDot: {
    width: 16,
    backgroundColor: Colors.primary,
  },

  // ─── Alerts ──────────────────────────────────

  successBanner: {
    backgroundColor: Colors.surface,
    borderLeftWidth: 3,
    borderLeftColor: Colors.secondary,
    borderRadius: 6,
    padding: 12,
  },

  warningBanner: {
    backgroundColor: Colors.surface,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    borderRadius: 6,
    padding: 12,
  },

  errorBanner: {
    backgroundColor: Colors.surface,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    borderRadius: 6,
    padding: 12,
  },

  infoBanner: {
    backgroundColor: Colors.surface,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
    borderRadius: 6,
    padding: 12,
  },

});

export default GlobalStyles;