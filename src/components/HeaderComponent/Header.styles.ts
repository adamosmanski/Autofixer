import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme/theme';

const AVATAR = 48;

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  texts: { flex: 1 },
  date: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  greeting: {
    marginTop: 2,
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },
  avatar: {
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.textOnDark,
    fontWeight: '700',
    fontSize: 17,
  },
  dot: {
    position: 'absolute',
    top: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: colors.critical,
    borderWidth: 2,
    borderColor: colors.background,
  },
});
