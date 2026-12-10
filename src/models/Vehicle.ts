export type FuelType = 'benzyna' | 'diesel' | 'hybryda' | 'elektryk';

/** Odpowiednik klasy encji/DTO w C#. `type`/`interface` istnieje tylko w czasie kompilacji. */
export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  mileageKm: number;
  fuel: FuelType;
}

export type VehicleId = Vehicle['id'];
