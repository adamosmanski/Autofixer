import { Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import type { CostPoint, Vehicle, VehicleHealth } from '../../models';
import { formatCurrency, formatKm } from '../../services/formatService';
import { statusColor, tint } from '../../theme/theme';
import { HealthRing } from './HealthRing';
import { styles } from './HealthCard.styles';

const STATUS_LABEL: Record<VehicleHealth['status'], string> = {
  good: 'Dobry stan',
  attention: 'Wymaga uwagi',
  critical: 'Pilne',
};

interface HealthCardProps {
  vehicle: Vehicle;
  health: VehicleHealth;
  costs: CostPoint[];
}

export const HealthCard = ({ vehicle, health, costs }: HealthCardProps) => {
  const color = statusColor[health.status];
  // ostatni punkt kosztów = ostatnie 30 dni
  const last30 = costs[costs.length - 1];

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <HealthRing score={health.score} />

        {/* key = id auta → przy zmianie auta tekst wchodzi z animacją */}
        <Animated.View key={`${vehicle.id}-${health.status}`} entering={FadeIn.duration(350)} style={styles.summary}>
          <View style={[styles.badge, { backgroundColor: tint(color) }]}>
            <View style={[styles.badgeDot, { backgroundColor: color }]} />
            <Text style={[styles.badgeText, { color }]}>{STATUS_LABEL[health.status]}</Text>
          </View>
          <Text style={styles.headline}>{health.headline}</Text>
          {health.upcomingCost > 0 && (
            <Text style={styles.subline}>W ciągu 30 dni: ok. {formatCurrency(health.upcomingCost)}</Text>
          )}
        </Animated.View>
      </View>

      <View style={styles.stats}>
        <Stat label="Przebieg" value={formatKm(vehicle.mileageKm)} />
        <Stat label="Paliwo" value={vehicle.fuel.charAt(0).toUpperCase() + vehicle.fuel.slice(1)} />
        <Stat label="Rocznik" value={String(vehicle.year)} />
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Naprawy · 30 dni</Text>
          <Text style={styles.footerValue}>{last30?.visits ?? 0}</Text>
        </View>
        <View style={styles.footerRight}>
          <Text style={styles.footerLabel}>Koszt · 30 dni</Text>
          <Text style={styles.footerValue}>{formatCurrency(last30?.total ?? 0)}</Text>
        </View>
      </View>
    </View>
  );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.stat}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue} numberOfLines={1}>
      {value}
    </Text>
  </View>
);
