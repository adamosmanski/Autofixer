import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from '../../theme/theme';

const DOT = 14;

export const styles = StyleSheet.create({
  section: { marginBottom: spacing.xxl },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.xl,
    ...shadow,
  },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  workshopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: spacing.xs,
  },
  workshopName: { fontSize: 13, color: colors.text, fontWeight: '600' },
  meta: { fontSize: 13, color: colors.textMuted },

  stepper: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  step: { flex: 1, alignItems: 'center' },
  stepTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    height: DOT * 2,
  },
  line: { flex: 1, height: 3, backgroundColor: colors.track, borderRadius: 2 },
  lineDone: { backgroundColor: colors.navy },
  lineHidden: { backgroundColor: 'transparent' },
  dotWrap: {
    width: DOT * 2,
    height: DOT * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    position: 'absolute',
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    backgroundColor: colors.attention,
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    backgroundColor: colors.card,
    borderWidth: 3,
    borderColor: colors.track,
  },
  dotDone: { backgroundColor: colors.navy, borderColor: colors.navy },
  dotCurrent: { backgroundColor: colors.attention, borderColor: colors.card },
  stepLabel: { marginTop: spacing.xs, fontSize: 12, color: colors.textMuted, fontWeight: '500' },
  stepLabelCurrent: { color: colors.text, fontWeight: '800' },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  footerRight: { alignItems: 'flex-end' },
  footerLabel: { fontSize: 12, color: colors.textMuted },
  footerValue: { marginTop: 2, fontSize: 15, fontWeight: '800', color: colors.text },
});
