import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { styles } from './AssistantButton.styles';

interface AssistantButtonProps {
  bottomInset: number;
  onPress: () => void;
}

/** Pływający przycisk na dole ekranu – otwiera Asystenta Adama. */
export const AssistantButton = ({ bottomInset, onPress }: AssistantButtonProps) => {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View
      entering={FadeInDown.delay(700).springify().damping(14)}
      style={[styles.wrap, { bottom: bottomInset + 16 }]}
      pointerEvents="box-none"
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.94, { damping: 15, stiffness: 320 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 10, stiffness: 220 });
        }}
        accessibilityRole="button"
        accessibilityLabel="Otwórz Asystenta Adama"
      >
        <Animated.View style={[styles.button, style]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <Text style={styles.label}>Zapytaj Adama</Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
};
