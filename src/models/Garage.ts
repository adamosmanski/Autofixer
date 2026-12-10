import type { CostPoint, MonthlyCostSeed } from './Cost';
import type { Reminder, ReminderSeed } from './Reminder';
import type { Repair, RepairSeed } from './Repair';
import type { Vehicle, VehicleId } from './Vehicle';

export interface Driver {
  firstName: string;
  lastName: string;
}

/** Kształt pliku garage.json. `Record<K, V>` ≈ `Dictionary<K, V>`. */
export interface GarageSeed {
  driver: Driver;
  vehicles: Vehicle[];
  reminders: ReminderSeed[];
  repairs: RepairSeed[];
  costs: Record<VehicleId, MonthlyCostSeed[]>;
}

/** Dane po "uwodnieniu" – daty policzone względem dzisiaj. */
export interface Garage {
  driver: Driver;
  vehicles: Vehicle[];
  reminders: Reminder[];
  repairs: Repair[];
  costs: Record<VehicleId, CostPoint[]>;
}
