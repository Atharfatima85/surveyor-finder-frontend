import { StyleSheet, Text as NativeText } from 'react-native';

import { colors, fonts } from '../theme';

/** variant: "title", "heading", "strong", "body", "small" or "caption" (a short label in capitals). */
export function Text({ variant = 'body', color = 'text', style, ...props }) {
  return (
    <NativeText
      accessibilityRole={variant === 'title' || variant === 'heading' ? 'header' : undefined}
      style={[styles.base, styles[variant], { color: colors[color] }, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 23, includeFontPadding: false },
  title: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, letterSpacing: -0.6 },
  heading: { fontFamily: fonts.heavy, fontSize: 19, lineHeight: 25, letterSpacing: -0.2 },
  strong: { fontFamily: fonts.semibold },
  body: {},
  small: { fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 17, letterSpacing: 0.8, textTransform: 'uppercase' },
});
