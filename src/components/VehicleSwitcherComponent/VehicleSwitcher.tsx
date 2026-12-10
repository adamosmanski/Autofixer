import { useEffect } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { Vehicle, VehicleId } from '../../models';
import { haptics } from '../../services/hapticsService';
import { colors } from '../../theme/theme';
import { styles } from './VehicleSwitcher.styles';

interface VehicleSwitcherProps {
  vehicles: Vehicle[];
  selectedId: VehicleId;
  onSelect: (id: VehicleId) => void;
}

export const VehicleSwitcher = ({ vehicles, selectedId, onSelect }: VehicleSwitcherProps) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.row}
    style={styles.scroll}
  >
    {vehicles.map((v) => (
      <VehicleChip
        key={v.id}
        vehicle={v}
        selected={v.id === selectedId}
        onPress={() => {
          if (v.id === selectedId) return;
          haptics.select();
          onSelect(v.id);
        }}
      />
    ))}
  </ScrollView>
);

interface ChipProps {
  vehicle: Vehicle;
  selected: boolean;
  onPress: () => void;
}

const VehicleChip = ({ vehicle, selected, onPress }: ChipProps) => {
  // 0 = niewybrany, 1 = wybrany. Kolory liczone na wątku UI (60 fps), nie w JS.
  const progress = useSharedValue(selected ? 1 : 0);
  const pressed = useSharedValue(1);

  useEffect(() => {
    progress.value = withTiming(selected ? 1 : 0, { duration: 320 });
  }, [selected, progress]);

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], [colors.card, colors.navy]),
    borderColor: interpolateColor(progress.value, [0, 1], [colors.border, colors.navy]),
    transform: [{ scale: pressed.value }],
  }));
  const titleStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [colors.text, colors.textOnDark]),
  }));
  const plateStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [colors.textMuted, '#AEB8C7']),
  }));

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        pressed.value = withSpring(0.95, { damping: 15, stiffness: 300 });
      }}
      onPressOut={() => {
        pressed.value = withSpring(1, { damping: 12, stiffness: 250 });
      }}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Animated.View style={[styles.chip, containerStyle]}>
        <View>
          <Animated.Text style={[styles.title, titleStyle]} numberOfLines={1}>
            {vehicle.make} {vehicle.model}
          </Animated.Text>
          <Animated.Text style={[styles.plate, plateStyle]}>{vehicle.plate}</Animated.Text>
        </View>
      </Animated.View>
    </Pressable>
  );
};
