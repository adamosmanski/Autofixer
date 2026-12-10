export type HealthStatus = 'good' | 'attention' | 'critical';

export interface VehicleHealth {
  /** 0–100 */
  score: number;
  status: HealthStatus;
  openIssues: number;
  headline: string;
  /** Suma szacowanych kosztów terminów w ciągu 30 dni (w tym zaległych). */
  upcomingCost: number;
}
