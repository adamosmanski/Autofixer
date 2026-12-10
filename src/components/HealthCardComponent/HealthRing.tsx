import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedProps,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';
import { colors } from '../../theme/theme';
import { RING_SIZE, RING_STROKE, styles } from './HealthCard.styles';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const R = (RING_SIZE - RING_STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * R;

interface HealthRingProps {
  score: number;
}

/** Okrąg 0–100: długość łuku i kolor (czerwony → pomarańczowy → zielony) animowane razem. */
export const HealthRing = ({ score }: HealthRingProps) => {
  const progress = useSharedValue(0);
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    progress.value = withTiming(score, { duration: 900, easing: Easing.out(Easing.cubic) });
  }, [score, progress]);

  // Licznik w środku "dobiega" do wyniku razem z łukiem
  useAnimatedReaction(
    () => Math.round(progress.value),
    (current, previous) => {
      if (current !== previous) scheduleOnRN(setDisplayed, current);
    },
  );

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value / 100),
    stroke: interpolateColor(
      progress.value,
      [0, 40, 60, 80, 100],
      [colors.critical, colors.critical, colors.attention, colors.good, colors.good],
    ),
  }));

  return (
    <View style={styles.ring}>
      <Svg width={RING_SIZE} height={RING_SIZE}>
        <Circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={R}
          stroke={colors.track}
          strokeWidth={RING_STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={R}
          strokeWidth={RING_STROKE}
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          fill="none"
          // start łuku na "godzinie 12"
          transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
          animatedProps={animatedProps}
        />
      </Svg>
      <View style={styles.ringCenter} pointerEvents="none">
        <Text style={styles.ringValue}>{displayed}</Text>
        <Text style={styles.ringCaption}>/ 100</Text>
      </View>
    </View>
  );
};
