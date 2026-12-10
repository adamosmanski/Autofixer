import seed from '../data/garage.json';
import type {
  CostPoint,
  Garage,
  GarageSeed,
  Reminder,
  ReminderSeed,
  Repair,
  RepairSeed,
  VehicleId,
} from '../models';
import { addDays, addHoursRounded, diffInDays, formatMonthShort } from './dateService';

/**
 * "Repozytorium" danych – zamiast EF + SQL czytamy lokalny JSON.
 * Mapowanie Seed -> model to odpowiednik AutoMappera / ręcznego mapowania DTO.
 */

const toReminder = ({ dueInDays, ...rest }: ReminderSeed, now: Date): Reminder => {
  const dueDate = addDays(now, dueInDays);
  return { ...rest, dueDate, daysLeft: diffInDays(now, dueDate) };
};

const toRepair = ({ etaInHours, ...rest }: RepairSeed, now: Date): Repair => ({
  ...rest,
  eta: addHoursRounded(now, etaInHours),
});

const toCostPoints = (months: GarageSeed['costs'][VehicleId], now: Date): CostPoint[] =>
  months.map((m, i) => {
    // ostatni element = bieżący miesiąc, wcześniejsze cofamy o (n-1-i) miesięcy
    const monthDate = new Date(now.getFullYear(), now.getMonth() - (months.length - 1 - i), 1);
    return { ...m, label: formatMonthShort(monthDate), total: m.fuel + m.service };
  });

export const loadGarage = (now: Date = new Date()): Garage => {
  // JSON nie ma typów – rzutujemy na kontrakt (jak JsonSerializer.Deserialize<GarageSeed>)
  const data = seed as GarageSeed;

  const costs: Garage['costs'] = {};
  for (const [vehicleId, months] of Object.entries(data.costs)) {
    costs[vehicleId] = toCostPoints(months, now);
  }

  return {
    driver: data.driver,
    vehicles: data.vehicles,
    reminders: data.reminders.map((r) => toReminder(r, now)),
    repairs: data.repairs.map((r) => toRepair(r, now)),
    costs,
  };
};

/** LINQ: reminders.Where(r => r.VehicleId == id && !done.Contains(r.Id)).OrderBy(r => r.DueDate) */
export const remindersFor = (
  reminders: Reminder[],
  vehicleId: VehicleId,
  completedIds: ReadonlySet<string>,
): Reminder[] =>
  reminders
    .filter((r) => r.vehicleId === vehicleId && !completedIds.has(r.id))
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());

/** FirstOrDefault – aktywna naprawa auta (albo undefined). */
export const activeRepairFor = (repairs: Repair[], vehicleId: VehicleId): Repair | undefined =>
  repairs.find((r) => r.vehicleId === vehicleId);
