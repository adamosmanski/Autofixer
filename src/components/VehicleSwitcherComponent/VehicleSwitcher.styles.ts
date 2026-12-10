import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  scroll: {
    marginHorizontal: -spacing.xl,
    marginBottom: spacing.lg,
  },
  row: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    minWidth: 132,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  plate: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
});
