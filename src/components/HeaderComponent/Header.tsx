import { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import type { Driver } from '../../models';
import { formatLongDate } from '../../services/dateService';
import { initials } from '../../services/formatService';
import { styles } from './Header.styles';

interface HeaderProps {
  driver: Driver;
  hasUrgent: boolean;
}

export const Header = ({ driver, hasUrgent }: HeaderProps) => {
  // ≈ DateTime.Now – liczone przy montażu komponentu
  const today = useMemo(() => formatLongDate(new Date()), []);

  return (
    <Animated.View entering={FadeInDown.duration(450)} style={styles.container}>
      <View style={styles.texts}>
        <Text style={styles.date}>{today}</Text>
        <Text style={styles.greeting}>Cześć {driver.firstName}!</Text>
      </View>

      <View style={styles.avatar} accessibilityLabel={`Profil: ${driver.firstName} ${driver.lastName}`}>
        <Text style={styles.avatarText}>{initials(driver.firstName, driver.lastName)}</Text>
        {hasUrgent && <Animated.View entering={ZoomIn.delay(500).springify()} style={styles.dot} />}
      </View>
    </Animated.View>
  );
};
