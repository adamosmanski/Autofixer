import type { VehicleId } from './Vehicle';

export type ReminderKind = 'inspection' | 'insurance' | 'oil' | 'tires' | 'brakes';

/** Rekord w pliku JSON – termin zapisany względnie (za ile dni). */
export interface ReminderSeed {
  id: string;
  vehicleId: VehicleId;
  kind: ReminderKind;
  title: string;
  dueInDays: number;
  estimatedCost: number;
}

/** Model używany w UI – `Omit<>` działa jak "skopiuj klasę bez tego pola". */
export type Reminder = Omit<ReminderSeed, 'dueInDays'> & {
  dueDate: Date;
  daysLeft: number;
};
