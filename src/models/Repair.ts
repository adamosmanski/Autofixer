import type { VehicleId } from './Vehicle';

export type RepairStage = 'accepted' | 'diagnosis' | 'repair' | 'ready';

export interface Workshop {
  name: string;
  rating: number;
  distanceKm: number;
}

export interface RepairSeed {
  id: string;
  vehicleId: VehicleId;
  title: string;
  workshop: Workshop;
  stage: RepairStage;
  quote: number;
  etaInHours: number;
}

export type Repair = Omit<RepairSeed, 'etaInHours'> & {
  eta: Date;
};
