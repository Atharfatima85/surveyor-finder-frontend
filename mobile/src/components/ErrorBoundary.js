import { StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import { StateView } from './StateView';

/** Shown instead of a white screen when a screen fails to draw. */
export function ErrorBoundary({ retry }) {
  return (
    <View style={styles.screen}>
      <StateView title="Something went wrong" message="The app ran into a problem." action="Try again" onAction={retry} />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: colors.welcome } });
