import { Image, StyleSheet, View } from 'react-native';

import { colors, shadow } from '../theme';
import { FormScreen } from './FormScreen';
import { Text } from './Text';

/** The white card of the signed-out screens, with the pin on top. */
export function AuthScreen({ title, subtitle, children }) {
  return (
    <FormScreen style={styles.screen} contentStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Image source={require('../../assets/brand.png')} style={styles.brand} accessible={false} />
          <Text variant="caption" color="green">Nearest Surveyor</Text>
          <Text variant="title" style={styles.title}>{title}</Text>
          {subtitle && <Text variant="small" color="soft" style={styles.centered}>{subtitle}</Text>}
        </View>
        {children}
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.welcome },
  content: { flexGrow: 1, justifyContent: 'center', padding: 16 },
  card: { gap: 18, padding: 20, paddingTop: 26, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.panelLine, borderRadius: 20, boxShadow: shadow },
  header: { alignItems: 'center', gap: 6 },
  brand: { width: 56, height: 56, marginBottom: 6 },
  title: { fontSize: 24, lineHeight: 30, textAlign: 'center' },
  centered: { textAlign: 'center' },
});
