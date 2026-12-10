import { useCallback, useEffect } from 'react';
import { BackHandler, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  FadeInDown,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import type { CostPoint, Tip, TipCategory, Vehicle } from '../../models';
import { haptics } from '../../services/hapticsService';
import { colors } from '../../theme/theme';
import { RefreshIcon } from '../IconsComponent/Icons';
import { CostChart } from './CostChart';
import { TipIllustration } from './TipIllustration';
import { styles } from './AssistantDrawer.styles';

/** Panel zajmuje maksymalnie połowę ekranu. */
const HEIGHT_RATIO = 0.5;
/** Zamknięcie po ściągnięciu o ≥ 20% wysokości panelu (albo szybkim machnięciu w dół). */
const CLOSE_RATIO = 0.2;
const CLOSE_VELOCITY = 900;
const OPEN_SPRING = { damping: 17, stiffness: 170, mass: 0.9 } as const;

const CATEGORY_LABEL: Record<TipCategory, string> = {
  tires: 'Opony',
  oil: 'Olej',
  battery: 'Akumulator',
  brakes: 'Hamulce',
};

interface AssistantDrawerProps {
  tip: Tip;
  vehicle: Vehicle;
  costs: CostPoint[];
  onNextTip: () => void;
  /** wywoływane PO zakończeniu animacji zamykania */
  onClosed: () => void;
}

/**
 * Montowany tylko, gdy otwarty (rodzic robi {open && <AssistantDrawer/>}).
 * Cała animacja (spring, gest, tło) liczona jest na wątku UI przez Reanimated.
 */
export const AssistantDrawer = ({ tip, vehicle, costs, onNextTip, onClosed }: AssistantDrawerProps) => {
  const { height: screenH } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetH = Math.round(screenH * HEIGHT_RATIO);
  const closeDistance = sheetH * CLOSE_RATIO;

  const translateY = useSharedValue(sheetH); // start: schowany pod ekranem
  const backdrop = useSharedValue(0);
  const pastThreshold = useSharedValue(false);
  const closing = useSharedValue(false);

  // Otwarcie: sprężyste wysunięcie + przyciemnienie tła + haptyka
  useEffect(() => {
    haptics.open();
    translateY.value = withSpring(0, OPEN_SPRING);
    backdrop.value = withTiming(1, { duration: 260 });
  }, [translateY, backdrop]);

  const close = useCallback(() => {
    if (closing.value) return;
    closing.value = true;
    haptics.close();
    backdrop.value = withTiming(0, { duration: 220 });
    translateY.value = withTiming(sheetH, { duration: 240, easing: Easing.in(Easing.cubic) }, (finished) => {
      if (finished) scheduleOnRN(onClosed);
    });
  }, [backdrop, translateY, closing, sheetH, onClosed]);

  // Przycisk "wstecz" na Androidzie zamyka panel zamiast aplikacji
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => sub.remove();
  }, [close]);

  const pan = usePanGesture({
    activeOffsetY: [-8, 8],
    onUpdate: (e) => {
      'worklet';
      const y = e.translationY;
      // w dół: 1:1; w górę: "gumowy" opór – panel nie wyjdzie ponad 50%
      translateY.value = y >= 0 ? y : -Math.sqrt(-y) * 2.2;
      backdrop.value = 1 - Math.max(0, y) / sheetH;

      const past = y > closeDistance;
      if (past !== pastThreshold.value) {
        pastThreshold.value = past;
        scheduleOnRN(haptics.threshold); // "klik" przy przekroczeniu progu 20%
      }
    },
    onDeactivate: (e) => {
      'worklet';
      pastThreshold.value = false;
      if (e.translationY > closeDistance || e.velocityY > CLOSE_VELOCITY) {
        scheduleOnRN(close);
      } else {
        translateY.value = withSpring(0, OPEN_SPRING);
        backdrop.value = withTiming(1, { duration: 200 });
      }
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));
  const backdropStyle = useAnimatedStyle(() => ({ opacity: backdrop.value * 0.45 }));

  const handleNextTip = () => {
    haptics.select();
    onNextTip();
  };

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={styles.fill} onPress={close} accessibilityLabel="Zamknij asystenta" />
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.sheet, { height: sheetH, paddingBottom: insets.bottom + 12 }, sheetStyle]}>
          <View style={styles.handle} />

          <Animated.View entering={FadeInDown.delay(120).springify().damping(16)} style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.headerText}>
              <Text style={styles.name}>Asystent Adam</Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                Porada dla: {vehicle.make} {vehicle.model}
              </Text>
            </View>
            <Pressable onPress={handleNextTip} hitSlop={8} style={styles.refresh} accessibilityLabel="Kolejna porada">
              <RefreshIcon color={colors.text} />
            </Pressable>
          </Animated.View>

          {/* key=tip.id → nowa porada = ponowna animacja wejścia */}
          <View key={tip.id} style={styles.tip}>
            <Animated.View entering={ZoomIn.delay(200).springify().damping(12)}>
              <TipIllustration category={tip.category} />
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(260).springify().damping(16)} style={styles.tipBody}>
              <Text style={styles.chip}>{CATEGORY_LABEL[tip.category]}</Text>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipText} numberOfLines={4}>
                {tip.body}
              </Text>
            </Animated.View>
          </View>

          <Animated.View entering={FadeInDown.delay(340).springify().damping(16)} style={styles.chart}>
            <CostChart points={costs} delay={420} />
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};
