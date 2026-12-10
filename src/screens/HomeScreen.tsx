import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AssistantButton } from '../components/AssistantComponent/AssistantButton';
import { AssistantDrawer } from '../components/AssistantComponent/AssistantDrawer';
import { Header } from '../components/HeaderComponent/Header';
import { HealthCard } from '../components/HealthCardComponent/HealthCard';
import { Upcoming } from '../components/UpcomingComponent/Upcoming';
import { VehicleSwitcher } from '../components/VehicleSwitcherComponent/VehicleSwitcher';
import { Workshop } from '../components/WorkshopComponent/Workshop';
import { useGarage } from '../hooks/useGarage';
import type { Tip } from '../models';
import { pickRandomTip } from '../services/tipService';
import { colors, spacing } from '../theme/theme';

/** Ekran główny – składa komponenty i podaje im dane z "ViewModelu" (useGarage). */
export const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const garage = useGarage();

  const [assistantOpen, setAssistantOpen] = useState(false);
  const [tip, setTip] = useState<Tip>(() => pickRandomTip());

  const openAssistant = useCallback(() => {
    setTip((prev) => pickRandomTip(prev.id)); // za każdym otwarciem inna porada
    setAssistantOpen(true);
  }, []);
  const nextTip = useCallback(() => setTip((prev) => pickRandomTip(prev.id)), []);
  const closeAssistant = useCallback(() => setAssistantOpen(false), []);

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Header driver={garage.driver} hasUrgent={garage.hasUrgent} />
        <VehicleSwitcher
          vehicles={garage.vehicles}
          selectedId={garage.vehicle.id}
          onSelect={garage.selectVehicle}
        />
        <HealthCard vehicle={garage.vehicle} health={garage.health} costs={garage.costs} />
        {garage.repair && <Workshop repair={garage.repair} />}
        <Upcoming
          vehicleId={garage.vehicle.id}
          reminders={garage.reminders}
          onComplete={garage.completeReminder}
        />
      </ScrollView>

      {!assistantOpen && <AssistantButton bottomInset={insets.bottom} onPress={openAssistant} />}

      {assistantOpen && (
        <AssistantDrawer
          tip={tip}
          vehicle={garage.vehicle}
          costs={garage.costs}
          onNextTip={nextTip}
          onClosed={closeAssistant}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.xl },
});
