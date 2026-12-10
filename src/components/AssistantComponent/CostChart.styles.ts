import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme/theme';

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: { fontSize: 13, fontWeight: '800', color: colors.text },
  legend: { flexDirection: 'row', alignItems: 'center' },
  legendDot: { width: 8, height: 8, borderRadius: 4, marginLeft: spacing.sm, marginRight: 4 },
  legendText: { fontSize: 11, color: colors.textMuted },
  area: {
    flex: 1,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  barSlot: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar: {
    width: '58%',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barDim: { opacity: 0.55 },
  fuel: { backgroundColor: colors.fuel },
  service: { backgroundColor: colors.service },
  labels: { flexDirection: 'row', marginTop: 4 },
  label: { flex: 1, textAlign: 'center', fontSize: 11, color: colors.textMuted },
  labelCurrent: { color: colors.text, fontWeight: '800' },
  caption: { marginTop: 4, fontSize: 11, color: colors.textMuted, textAlign: 'right' },
});
