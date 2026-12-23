import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSession } from '../context/session';
import { useSubmit } from '../hooks/useSubmit';
import { colors, MAX_WIDTH } from '../theme';
import { Button } from './Button';
import { ErrorState } from './StateView';

/** Opening the app without a connection: the person stays signed in and can try again. */
export function Unreachable() {
  const { error, restore, signOut } = useSession();
  const { top } = useSafeAreaInsets();
  const { busy, run } = useSubmit();
  return (
    <View style={[styles.screen, { paddingTop: top + 20 }]}>
      <ErrorState error={error} onRetry={() => run(restore)} busy={busy} />
      <Button title="Sign out" kind="link" onPress={() => run(signOut)} disabled={busy} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', justifyContent: 'center', gap: 12, padding: 20, backgroundColor: colors.welcome },
});
