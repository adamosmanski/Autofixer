import { useCallback, useMemo, useState } from 'react';
import type { VehicleId } from '../models';
import { activeRepairFor, loadGarage, remindersFor } from '../services/garageService';
import { computeHealth } from '../services/healthService';

/**
 * "ViewModel" ekranu głównego. useState ≈ właściwość z INotifyPropertyChanged,
 * useMemo ≈ właściwość wyliczana (computed), przeliczana tylko gdy zmienią się zależności.
 */
export const useGarage = () => {
  // Dane wczytujemy raz – leniwy inicjalizator (jak Lazy<T>)
  const [garage] = useState(() => loadGarage(new Date()));
  const [selectedId, setSelectedId] = useState<VehicleId>(garage.vehicles[0].id);
  const [completedIds, setCompletedIds] = useState<ReadonlySet<string>>(() => new Set());

  const vehicle = useMemo(
    () => garage.vehicles.find((v) => v.id === selectedId) ?? garage.vehicles[0],
    [garage, selectedId],
  );

  const reminders = useMemo(
    () => remindersFor(garage.reminders, vehicle.id, completedIds),
    [garage, vehicle.id, completedIds],
  );

  const repair = useMemo(() => activeRepairFor(garage.repairs, vehicle.id), [garage, vehicle.id]);
  const costs = garage.costs[vehicle.id] ?? [];
  const health = useMemo(() => computeHealth(vehicle, reminders, repair), [vehicle, reminders, repair]);

  /** Czerwona kropka przy awatarze: czy w CAŁYM garażu jest coś pilnego (≤ 7 dni). */
  const hasUrgent = useMemo(
    () => garage.reminders.some((r) => !completedIds.has(r.id) && r.daysLeft <= 7),
    [garage, completedIds],
  );

  // Stan niemutowalny: zamiast set.Add() tworzymy nowy Set – React porównuje referencje.
  const completeReminder = useCallback((id: string) => {
    setCompletedIds((prev) => new Set(prev).add(id));
  }, []);

  return {
    driver: garage.driver,
    vehicles: garage.vehicles,
    vehicle,
    selectVehicle: setSelectedId,
    reminders,
    repair,
    costs,
    health,
    hasUrgent,
    completeReminder,
  };
};
