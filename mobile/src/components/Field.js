import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, focusRing, fonts, radius, TARGET } from '../theme';
import { Text } from './Text';

/** Label, hint and error around any form control. */
export function FieldFrame({ label, hint, error, children }) {
  return (
    <View style={styles.frame}>
      <Text variant="strong" color="label" style={styles.label}>{label}</Text>
      {hint && <Text variant="small" color="soft">{hint}</Text>}
      {children}
      {error && <Text variant="small" color="red" accessibilityLiveRegion="polite">{error}</Text>}
    </View>
  );
}

/** icon: a name from the Feather set. */
export function Field({ label, hint, error, icon, secret = false, style, onFocus, onBlur, ...input }) {
  const [focused, setFocused] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <FieldFrame label={label} hint={hint} error={error}>
      <View style={[styles.box, focused && styles.focused, error && styles.wrong]}>
        {icon && <Feather name={icon} size={18} color={colors.green} style={styles.icon} />}
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={[error, hint].filter(Boolean).join(' ') || undefined}
          placeholderTextColor={colors.soft}
          selectionColor={colors.green}
          secureTextEntry={secret && !shown}
          autoCapitalize={secret ? 'none' : undefined}
          autoCorrect={secret ? false : undefined}
          onFocus={(event) => { setFocused(true); onFocus?.(event); }}
          onBlur={(event) => { setFocused(false); onBlur?.(event); }}
          style={[styles.input, style]}
          {...input}
        />
        {secret && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={shown ? 'Hide password' : 'Show password'}
            onPress={() => setShown(!shown)}
            style={styles.reveal}
          >
            <Feather name={shown ? 'eye-off' : 'eye'} size={19} color={colors.soft} />
          </Pressable>
        )}
      </View>
    </FieldFrame>
  );
}

const styles = StyleSheet.create({
  frame: { gap: 6 },
  label: { fontSize: 15, lineHeight: 21 },
  box: {
    flexDirection: 'row',
    minHeight: TARGET,
    backgroundColor: colors.field,
    borderWidth: 1.5,
    borderColor: colors.fieldLine,
    borderRadius: radius.button,
  },
  focused: { borderColor: colors.green, backgroundColor: colors.white, boxShadow: focusRing },
  wrong: { borderColor: colors.red },
  input: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 16,
    outlineStyle: 'none',
  },
  icon: { alignSelf: 'center', marginLeft: 12 },
  reveal: { width: TARGET, alignItems: 'center', justifyContent: 'center' },
});
