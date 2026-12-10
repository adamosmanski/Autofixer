import * as Haptics from 'expo-haptics';

/**
 * Jedno miejsce na "słownik" wibracji – komponenty mówią CO się stało,
 * a nie JAK ma zawibrować. Błędy (np. brak silnika wibracji w emulatorze) ignorujemy.
 */
const safe = (p: Promise<void>) => {
  p.catch(() => undefined);
};

export const haptics = {
  /** wybór auta, przełączenie porady */
  select: () => safe(Haptics.selectionAsync()),
  /** otwarcie panelu */
  open: () => safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  /** zamknięcie panelu */
  close: () => safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** przekroczenie progu zamknięcia podczas przeciągania */
  threshold: () => safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid)),
  /** zatwierdzenie terminu */
  success: () => safe(Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
};
