import { StyleSheet, View } from 'react-native';

import { useAnnounce } from '../hooks/useAnnounce';
import { messageOf } from '../lib/errors';
import { colors, radius } from '../theme';
import { Text } from './Text';

const TONES = {
  info: { backgroundColor: colors.panel, borderColor: colors.panelLine, text: 'label' },
  ok: { backgroundColor: colors.mint, borderColor: colors.mintLine, text: 'greenDark' },
  waiting: { backgroundColor: colors.amberTint, borderColor: colors.amberLine, text: 'amberDark' },
  error: { backgroundColor: colors.redTint, borderColor: colors.redLine, text: 'redDark' },
};

export function Notice({ tone = 'info', title, children }) {
  const { text, ...box } = TONES[tone];
  return (
    <View accessibilityLiveRegion="polite" style={[styles.box, box]}>
      {title && <Text variant="heading" color={text}>{title}</Text>}
      {children && <Text color={text}>{children}</Text>}
    </View>
  );
}

export function ErrorNotice({ error }) {
  const message = error && messageOf(error);
  useAnnounce(message);
  return error ? <Notice tone="error">{message}</Notice> : null;
}

const styles = StyleSheet.create({
  box: { gap: 4, paddingVertical: 12, paddingHorizontal: 14, borderWidth: 1, borderRadius: radius.panel },
});
