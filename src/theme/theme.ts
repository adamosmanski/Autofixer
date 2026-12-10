import type { HealthStatus } from '../models';

/** Wspólne "zasoby" – odpowiednik ResourceDictionary w WPF. */
export const colors = {
  navy: '#1b2431', // kolor marki Autofixer (theme-color ze strony)
  navySoft: '#2c3a4f',
  background: '#F3F5F8',
  card: '#FFFFFF',
  text: '#1b2431',
  textMuted: '#6B7480',
  textOnDark: '#FFFFFF',
  border: '#E4E8EE',
  track: '#EDF0F4',

  good: '#1FA463',
  attention: '#F28C28',
  critical: '#E03C31',

  fuel: '#1b2431',
  service: '#F28C28',
} as const;

export const statusColor: Record<HealthStatus, string> = {
  good: colors.good,
  attention: colors.attention,
  critical: colors.critical,
};

/** Kolor tła "rozjaśniony" dla odznak – hex + przezroczystość (alpha). */
export const tint = (hex: string, alpha = 0.12): string =>
  `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0')}`;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;
export const radius = { sm: 10, md: 16, lg: 22, pill: 999 } as const;

export const shadow = {
  shadowColor: '#1b2431',
  shadowOpacity: 0.07,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 },
  elevation: 3,
} as const;
