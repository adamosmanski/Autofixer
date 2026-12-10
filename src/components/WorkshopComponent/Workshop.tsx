import { useEffect, useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import type { Repair, RepairStage } from '../../models';
import { formatEta } from '../../services/dateService';
import { formatCurrency, formatDistance } from '../../services/formatService';
import { colors } from '../../theme/theme';
import { StarIcon } from '../IconsComponent/Icons';
import { styles } from './Workshop.styles';

const STEPS = ['Przyjęty', 'Naprawa', 'Odbiór'] as const;

/** 4 etapy z modelu → 3 kroki w UI (diagnoza liczy się jako "Naprawa"). */
const STAGE_TO_STEP: Record<RepairStage, number> = {
  accepted: 0,
  diagnosis: 1,
  repair: 1,
  ready: 2,
};

interface WorkshopProps {
  repair: Repair;
}

export const Workshop = ({ repair }: WorkshopProps) => {
  const current = STAGE_TO_STEP[repair.stage];
  const eta = useMemo(() => formatEta(repair.eta, new Date()), [repair.eta]);

  return (
    <Animated.View key={repair.id} entering={FadeInDown.duration(400)} style={styles.section}>
      <Text style={styles.sectionTitle}>W warsztacie</Text>

      <View style={styles.card}>
        <Text style={styles.title}>{repair.title}</Text>
        <View style={styles.workshopRow}>
          <Text style={styles.workshopName}>{repair.workshop.name}</Text>
          <Text style={styles.meta}> · </Text>
          <StarIcon color={colors.attention} />
          <Text style={styles.meta}> {repair.workshop.rating.toFixed(1).replace('.', ',')}</Text>
          <Text style={styles.meta}> · {formatDistance(repair.workshop.distanceKm)}</Text>
        </View>

        <View style={styles.stepper}>
          {STEPS.map((label, i) => (
            <View key={label} style={styles.step}>
              <View style={styles.stepTrack}>
                {/* linia przed kropką (lewa połowa) i po kropce (prawa połowa) */}
                <View style={[styles.line, i === 0 && styles.lineHidden, i <= current && styles.lineDone]} />
                <StepDot state={i < current ? 'done' : i === current ? 'current' : 'todo'} />
                <View
                  style={[styles.line, i === STEPS.length - 1 && styles.lineHidden, i < current && styles.lineDone]}
                />
              </View>
              <Text style={[styles.stepLabel, i === current && styles.stepLabelCurrent]}>{label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <View>
            <Text style={styles.footerLabel}>Wycena</Text>
            <Text style={styles.footerValue}>{formatCurrency(repair.quote)}</Text>
          </View>
          <View style={styles.footerRight}>
            <Text style={styles.footerLabel}>Termin odbioru</Text>
            <Text style={styles.footerValue}>{eta}</Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

/** Kropka etapu – bieżąca "oddycha" (pulsująca obwódka). */
const StepDot = ({ state }: { state: 'done' | 'current' | 'todo' }) => {
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (state === 'current') {
      pulse.value = withRepeat(withTiming(1, { duration: 1300, easing: Easing.out(Easing.quad) }), -1, false);
    }
  }, [state, pulse]);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.45 * (1 - pulse.value),
    transform: [{ scale: 1 + pulse.value * 1.3 }],
  }));

  return (
    <View style={styles.dotWrap}>
      {state === 'current' && <Animated.View style={[styles.halo, haloStyle]} />}
      <View style={[styles.dot, state === 'done' && styles.dotDone, state === 'current' && styles.dotCurrent]} />
    </View>
  );
};
