import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthScreen } from '../components/AuthScreen';
import { Button } from '../components/Button';
import { Notice } from '../components/Notice';
import { Text } from '../components/Text';
import { useSession } from '../context/session';
import { colors } from '../theme';

export default function Welcome() {
  const { ended } = useSession();
  const { top } = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: top }]}>
      <AuthScreen
        title="Find a surveyor near your property"
        subtitle="See driving distance and travel time to available surveyors, and call them."
      >
        {ended && <Notice>You have been signed out. Please sign in again.</Notice>}
        <View style={styles.actions}>
          <Button title="Sign In" onPress={() => router.push('/sign-in')} />
          <Button title="Create an account" kind="secondary" onPress={() => router.push('/sign-up')} />
        </View>
        <Text variant="small" color="soft" style={styles.centered}>Are you a surveyor? Add your own listing with the same account.</Text>
      </AuthScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.welcome },
  actions: { gap: 10 },
  centered: { textAlign: 'center' },
});
