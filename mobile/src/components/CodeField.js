import { Platform } from 'react-native';

import { fonts } from '../theme';
import { Field } from './Field';

/** The 6-digit code from the email. One field, so that autofill, paste and screen readers work. */
export function CodeField({ value, onChange, onComplete, error, ...props }) {
  const change = (text) => {
    const code = text.replace(/\D/g, '').slice(0, 6);
    onChange(code);
    if (code.length === 6 && code !== value) onComplete?.(code);
  };
  return (
    <Field
      label="6-digit code"
      error={error}
      value={value}
      onChangeText={change}
      keyboardType="number-pad"
      textContentType="oneTimeCode"
      autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
      autoCorrect={false}
      style={{ fontFamily: fonts.bold, fontSize: 24, letterSpacing: 8, fontVariant: ['tabular-nums'] }}
      {...props}
    />
  );
}
