import Feather from '@expo/vector-icons/Feather';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '../../components/Button';
import { ErrorNotice } from '../../components/Notice';
import { PrivacyLink } from '../../components/PrivacyLink';
import { TabScreen } from '../../components/TabScreen';
import { Text } from '../../components/Text';
import { useSession } from '../../context/session';
import { useSubmit } from '../../hooks/useSubmit';
import { colors, radius, TARGET } from '../../theme';

function Row({ icon, title, value, color = 'text', divided, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value ? `${title}: ${value}` : title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, divided && styles.divided, pressed && styles.pressed]}
    >
      <Feather name={icon} size={18} color={color === 'text' ? colors.green : colors[color]} />
      <View style={styles.rowText}>
        <Text variant="strong" color={color}>{title}</Text>
        {value && <Text color="soft">{value}</Text>}
      </View>
      <Feather name="chevron-right" size={20} color={colors.soft} />
    </Pressable>
  );
}

export default function Account() {
  const { user, signOut } = useSession();
  const { busy, error, run } = useSubmit();
  return (
    <TabScreen title="Account">
      <Text color="soft">Signed in as {user.email}</Text>
      <View style={styles.rows}>
        <Row icon="user" title="Change name" value={user.name} onPress={() => router.push('/change-name')} />
        <Row icon="lock" title="Change password" divided onPress={() => router.push('/change-password')} />
        <Row icon="trash-2" title="Delete account" color="red" divided onPress={() => router.push('/delete-account')} />
      </View>
      <ErrorNotice error={error} />
      <Button title="Sign Out" icon="log-out" kind="dangerQuiet" onPress={() => run(signOut)} busy={busy} />
      <PrivacyLink />
      <Text variant="small" color="soft" style={styles.version}>Version {Constants.expoConfig?.version}</Text>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  rows: { overflow: 'hidden', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.panel },
  row: { minHeight: TARGET + 12, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 14 },
  divided: { borderTopWidth: 1, borderColor: colors.panelLine },
  pressed: { backgroundColor: colors.mint },
  rowText: { flex: 1 },
  version: { textAlign: 'center' },
});
