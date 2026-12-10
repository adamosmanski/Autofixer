import { useEffect, useState } from 'react';
import { Text, View, type LayoutChangeEvent } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import type { CostPoint } from '../../models';
import { formatCurrency } from '../../services/formatService';
import { styles } from './CostChart.styles';

interface CostChartProps {
  points: CostPoint[];
  /** opóźnienie startu animacji (żeby słupki rosły po wysunięciu panelu) */
  delay?: number;
}

/** Wykres słupkowy (skumulowany): paliwo + serwis dla ostatnich miesięcy. */
export const CostChart = ({ points, delay = 0 }: CostChartProps) => {
  // Wysokość obszaru słupków znamy dopiero po ułożeniu layoutu (≈ ActualHeight w WPF)
  const [areaH, setAreaH] = useState(0);
  const max = Math.max(1, ...points.map((p) => p.total));
  const current = points[points.length - 1];

  const onLayout = (e: LayoutChangeEvent) => setAreaH(e.nativeEvent.layout.height);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Koszty · 6 mies.</Text>
        <View style={styles.legend}>
          <View style={[styles.legendDot, styles.fuel]} />
          <Text style={styles.legendText}>paliwo</Text>
          <View style={[styles.legendDot, styles.service]} />
          <Text style={styles.legendText}>serwis</Text>
        </View>
      </View>

      <View style={styles.area} onLayout={onLayout}>
        {areaH > 0 &&
          points.map((p, i) => (
            <Bar
              key={p.label}
              point={p}
              height={(p.total / max) * areaH}
              delay={delay + i * 70}
              highlighted={i === points.length - 1}
            />
          ))}
      </View>

      <View style={styles.labels}>
        {points.map((p, i) => (
          <Text key={p.label} style={[styles.label, i === points.length - 1 && styles.labelCurrent]}>
            {p.label}
          </Text>
        ))}
      </View>

      {current && <Text style={styles.caption}>Ten miesiąc: {formatCurrency(current.total)}</Text>}
    </View>
  );
};

interface BarProps {
  point: CostPoint;
  height: number;
  delay: number;
  highlighted: boolean;
}

const Bar = ({ point, height, delay, highlighted }: BarProps) => {
  const h = useSharedValue(0);

  useEffect(() => {
    h.value = withDelay(delay, withTiming(height, { duration: 650, easing: Easing.out(Easing.back(1.2)) }));
  }, [height, delay, h]);

  const style = useAnimatedStyle(() => ({ height: Math.max(0, h.value) }));

  return (
    <View style={styles.barSlot}>
      <Animated.View style={[styles.bar, !highlighted && styles.barDim, style]}>
        {point.service > 0 && <View style={[styles.service, { flex: point.service }]} />}
        <View style={[styles.fuel, { flex: Math.max(point.fuel, 1) }]} />
      </Animated.View>
    </View>
  );
};
