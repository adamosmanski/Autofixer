/**
 * Koszty z jednego miesiąca. Tablica w JSON jest uporządkowana od najstarszego
 * do bieżącego miesiąca (ostatni element = ostatnie 30 dni).
 * `visits` – dodane względem Twojej specyfikacji: liczba wizyt w serwisie,
 * potrzebna do statystyki "naprawy w ostatnich 30 dniach".
 */
export interface MonthlyCostSeed {
  fuel: number;
  service: number;
  visits: number;
}

export type CostPoint = MonthlyCostSeed & {
  label: string;
  total: number;
};
