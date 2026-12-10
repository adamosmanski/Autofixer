import type { HealthStatus, Reminder, Repair, Vehicle, VehicleHealth } from '../models';
import { plural } from './formatService';

/**
 * Reguły oceny stanu auta – czysta funkcja (bez stanu, bez UI),
 * więc łatwo ją przetestować jak metodę statyczną w C#.
 */
const PENALTY = {
  overdue: 25, // termin minął
  week: 12, // ≤ 7 dni
  month: 5, // ≤ 30 dni
  repairInProgress: 15,
  repairReady: 5,
  highMileage: 5, // > 200 000 km
} as const;

const HORIZON_DAYS = 30;

const statusFor = (score: number): HealthStatus =>
  score >= 75 ? 'good' : score >= 45 ? 'attention' : 'critical';

export const computeHealth = (
  vehicle: Vehicle,
  reminders: Reminder[],
  repair: Repair | undefined,
): VehicleHealth => {
  let score = 100;

  const relevant = reminders.filter((r) => r.daysLeft <= HORIZON_DAYS);
  const overdue = relevant.filter((r) => r.daysLeft < 0);

  for (const r of relevant) {
    if (r.daysLeft < 0) score -= PENALTY.overdue;
    else if (r.daysLeft <= 7) score -= PENALTY.week;
    else score -= PENALTY.month;
  }

  if (repair) score -= repair.stage === 'ready' ? PENALTY.repairReady : PENALTY.repairInProgress;
  if (vehicle.mileageKm > 200_000) score -= PENALTY.highMileage;

  score = Math.max(0, Math.min(100, score));
  const status = statusFor(score);
  const openIssues = relevant.length + (repair ? 1 : 0);
  const upcomingCost = relevant.reduce((sum, r) => sum + r.estimatedCost, 0);

  return { score, status, openIssues, upcomingCost, headline: buildHeadline(status, openIssues, overdue) };
};

const buildHeadline = (status: HealthStatus, openIssues: number, overdue: Reminder[]): string => {
  if (overdue.length > 0) {
    return overdue.length === 1
      ? `Pilne: ${overdue[0].title.toLowerCase()} jest po terminie`
      : `Pilne: ${overdue.length} ${plural(overdue.length, ['sprawa', 'sprawy', 'spraw'])} po terminie`;
  }
  if (status === 'good' && openIssues === 0) return 'Wszystko w porządku – możesz jechać spokojnie';
  if (openIssues === 0) return 'Wszystko w porządku';
  const verb = plural(openIssues, ['wymaga', 'wymagają', 'wymaga']);
  const noun = plural(openIssues, ['rzecz', 'rzeczy', 'rzeczy']);
  return status === 'good'
    ? `W porządku – ${openIssues} ${noun} na horyzoncie`
    : `${openIssues} ${noun} ${verb} uwagi`;
};
