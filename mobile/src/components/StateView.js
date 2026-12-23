import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAnnounce } from '../hooks/useAnnounce';
import { isOffline, messageOf } from '../lib/errors';
import { colors, radius } from '../theme';
import { Button } from './Button';
import { Text } from './Text';

/** What a screen shows instead of its content: nothing there yet, or something went wrong. */
export function StateView({ title, message, action, onAction, busy, children }) {
  return (
    <View accessibilityLiveRegion="polite" style={styles.panel}>
      <Text variant="heading">{title}</Text>
      {message && <Text color="soft">{message}</Text>}
      {children}
      {action && <Button title={action} onPress={onAction} busy={busy} style={styles.action} />}
    </View>
  );
}

export function ErrorState({ error, onRetry, busy }) {
  const title = isOffline(error) ? 'No connection' : 'That did not work';
  const message = messageOf(error);
  useAnnounce(`${title}. ${message}`);
  return <StateView title={title} message={message} action="Try again" onAction={onRetry} busy={busy} />;
}

export function Loading({ label }) {
  useAnnounce(label);
  return (
    <View accessibilityLiveRegion="polite" style={styles.loading}>
      <ActivityIndicator color={colors.green} />
      <Text color="soft">{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: 10, padding: 20, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.panel },
  action: { marginTop: 6, alignSelf: 'flex-start' },
  loading: { alignItems: 'center', gap: 12, paddingVertical: 40 },
});
