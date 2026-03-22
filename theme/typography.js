import { colors } from './colors';

export const typography = {
  headline: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: colors.primary,
    lineHeight: 28,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: colors.primary,
    lineHeight: 24,
  },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: colors.neutral,
    lineHeight: 20,
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: colors.neutralMid,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  mono: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 28,
    color: colors.primary,
    letterSpacing: 2,
  },
};
