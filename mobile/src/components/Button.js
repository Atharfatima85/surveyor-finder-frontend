import Feather from '@expo/vector-icons/Feather';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { colors, radius, TARGET } from '../theme';
import { Text } from './Text';

const KINDS = {
  primary: { background: colors.green, pressed: colors.greenPressed, border: colors.green, text: 'white' },
  secondary: { background: colors.white, pressed: colors.mint, border: colors.green, text: 'green' },
  danger: { background: colors.red, pressed: colors.redDark, border: colors.red, text: 'white' },
  dangerQuiet: { background: colors.redTint, pressed: colors.redLine, border: colors.redLine, text: 'redDark' },
  link: { background: 'transparent', pressed: colors.mint, border: 'transparent', text: 'green' },
};

/** icon: a name from the Feather set. */
export function Button({ title, onPress, kind = 'primary', icon, busy = false, disabled = false, style, ...props }) {
  const look = KINDS[kind];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || busy, busy }}
      disabled={disabled || busy}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? look.pressed : look.background, borderColor: look.border },
        disabled && styles.disabled,
        style,
      ]}
      {...props}
    >
      {busy && <ActivityIndicator color={colors[look.text]} />}
      {icon && !busy && <Feather name={icon} size={17} color={colors[look.text]} />}
      <Text variant="strong" color={look.text} style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: radius.button,
  },
  disabled: { opacity: 0.55 },
  label: { flexShrink: 1, textAlign: 'center' },
});
