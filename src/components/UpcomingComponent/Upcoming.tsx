import { useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOutLeft,
  LinearTransition,
  ZoomIn,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { Reminder } from '../../models';
import { formatCurrency, formatDueLabel } from '../../services/formatService';
import { haptics } from '../../services/hapticsService';
import { colors, tint } from '../../theme/theme';
import { CheckIcon, ReminderIcon } from '../IconsComponent/Icons';
import { styles } from './Upcoming.styles';

/** Kolor pilności terminu. */
const urgencyColor = (daysLeft: number): string =>
  daysLeft < 0 ? colors.critical : daysLeft <= 7 ? colors.attention : colors.good;

interface UpcomingProps {
  vehicleId: string;
  reminders: Reminder[];
  onComplete: (id: string) => void;
}

export const Upcoming = ({ vehicleId, reminders, onComplete }: UpcomingProps) => (
  <View style={styles.section}>
    <View style={styles.header}>
      <Text style={styles.sectionTitle}>Nadchodzące</Text>
      {reminders.length > 0 && (
        <Animated.View entering={ZoomIn} key={reminders.length} style={styles.count}>
          <Text style={styles.countText}>{reminders.length}</Text>
        </Animated.View>
      )}
    </View>

    {reminders.length === 0 ? (
      <Animated.View entering={ZoomIn.springify().damping(14)} style={styles.empty}>
        <Text style={styles.emptyEmoji}>🎉</Text>
        <Text style={styles.emptyTitle}>Wszystko ogarnięte!</Text>
        <Text style={styles.emptyText}>Brak terminów do pilnowania. Adam da znać, gdy coś się pojawi.</Text>
      </Animated.View>
    ) : (
      <View style={styles.list}>
        {reminders.map((r, i) => (
          // key z id auta: po zmianie auta wiersze wjeżdżają od nowa;
          // layout=LinearTransition: po usunięciu reszta płynnie się dosuwa
          <Animated.View
            key={`${vehicleId}-${r.id}`}
            entering={FadeIn.delay(i * 60).duration(300)}
            exiting={FadeOutLeft.duration(260)}
            layout={LinearTransition.springify().damping(18).stiffness(180)}
          >
            <ReminderRow reminder={r} onComplete={onComplete} />
          </Animated.View>
        ))}
      </View>
    )}
  </View>
);

interface RowProps {
  reminder: Reminder;
  onComplete: (id: string) => void;
}

const ReminderRow = ({ reminder, onComplete }: RowProps) => {
  const color = urgencyColor(reminder.daysLeft);
  const [done, setDone] = useState(false);
  const busy = useRef(false);
  const checked = useSharedValue(0);
  const scale = useSharedValue(1);

  const buttonStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(checked.value, [0, 1], [colors.card, colors.good]),
    borderColor: interpolateColor(checked.value, [0, 1], [colors.border, colors.good]),
    transform: [{ scale: scale.value }],
  }));

  const handleConfirm = () => {
    if (busy.current) return; // ochrona przed podwójnym kliknięciem
    busy.current = true;
    haptics.success();
    setDone(true);
    checked.value = withTiming(1, { duration: 180 });
    scale.value = withSequence(withSpring(1.18, { damping: 8, stiffness: 400 }), withSpring(1));
    // chwila na "odhaczenie", potem wiersz odjeżdża
    setTimeout(() => onComplete(reminder.id), 320);
  };

  return (
    <View style={styles.row}>
      <View style={[styles.icon, { backgroundColor: tint(color) }]}>
        <ReminderIcon kind={reminder.kind} color={color} />
      </View>

      <View style={styles.rowBody}>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {reminder.title}
        </Text>
        <View style={styles.rowMeta}>
          <Text style={[styles.due, { color }]}>{formatDueLabel(reminder.daysLeft)}</Text>
          <Text style={styles.cost}> · ok. {formatCurrency(reminder.estimatedCost)}</Text>
        </View>
      </View>

      <Pressable
        onPress={handleConfirm}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={`Oznacz jako zrobione: ${reminder.title}`}
      >
        <Animated.View style={[styles.check, buttonStyle]}>
          <CheckIcon color={done ? colors.textOnDark : colors.textMuted} />
        </Animated.View>
      </Pressable>
    </View>
  );
};
