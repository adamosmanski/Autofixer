/** Separator tysięcy: twarda spacja, jak w polskim zapisie ("12 450"). */
const groupThousands = (n: number): string =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const formatCurrency = (n: number): string => `${groupThousands(n)} zł`;
export const formatKm = (n: number): string => `${groupThousands(n)} km`;
export const formatDistance = (km: number): string => `${km.toFixed(1).replace('.', ',')} km`;

/**
 * Polska odmiana liczebników: 1 dzień, 2–4 dni, 5+ dni (a dla "rzecz": rzecz / rzeczy / rzeczy).
 * forms = [pojedyncza, 2–4, 5+]
 */
export const plural = (n: number, forms: [string, string, string]): string => {
  const abs = Math.abs(n);
  if (abs === 1) return forms[0];
  const last = abs % 10;
  const lastTwo = abs % 100;
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return forms[1];
  return forms[2];
};

/** "3 dni po terminie" / "dziś" / "jutro" / "za 12 dni" */
export const formatDueLabel = (daysLeft: number): string => {
  if (daysLeft < 0) {
    const n = -daysLeft;
    return `${n} ${n === 1 ? 'dzień' : 'dni'} po terminie`;
  }
  if (daysLeft === 0) return 'dziś';
  if (daysLeft === 1) return 'jutro';
  return `za ${daysLeft} dni`;
};

export const initials = (first: string, last: string): string =>
  `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
