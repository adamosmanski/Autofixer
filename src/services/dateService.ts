/**
 * Daty po polsku bez zależności od Intl – działa identycznie na każdym urządzeniu.
 * W C# zrobiłbyś to przez CultureInfo("pl-PL"); tu jawne tablice nazw.
 */
const DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
const MONTHS_GENITIVE = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
];
const MONTHS_SHORT = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const startOfDay = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** ≈ DateTime.Today.AddDays(n) */
export const addDays = (d: Date, days: number): Date => {
  const r = startOfDay(d);
  r.setDate(r.getDate() + days);
  return r;
};

/** ≈ DateTime.Now.AddHours(n), zaokrąglone do pełnej godziny w górę. */
export const addHoursRounded = (d: Date, hours: number): Date => {
  const r = new Date(d.getTime() + hours * 60 * 60 * 1000);
  if (r.getMinutes() > 0) r.setHours(r.getHours() + 1);
  r.setMinutes(0, 0, 0);
  return r;
};

/** Różnica w pełnych dniach kalendarzowych (b - a). */
export const diffInDays = (a: Date, b: Date): number =>
  Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / MS_PER_DAY);

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Czwartek, 10 grudnia" */
export const formatLongDate = (d: Date): string =>
  `${capitalize(DAYS[d.getDay()])}, ${d.getDate()} ${MONTHS_GENITIVE[d.getMonth()]}`;

/** "gru" – etykieta osi wykresu. */
export const formatMonthShort = (d: Date): string => MONTHS_SHORT[d.getMonth()];

const pad2 = (n: number) => n.toString().padStart(2, '0');

/** "dziś, 15:00" / "jutro, 09:00" / "pt. 12 gru, 15:00" */
export const formatEta = (eta: Date, now: Date): string => {
  const time = `${pad2(eta.getHours())}:${pad2(eta.getMinutes())}`;
  const days = diffInDays(now, eta);
  if (days === 0) return `dziś, ${time}`;
  if (days === 1) return `jutro, ${time}`;
  return `${DAYS[eta.getDay()].slice(0, 3)}. ${eta.getDate()} ${MONTHS_SHORT[eta.getMonth()]}, ${time}`;
};
