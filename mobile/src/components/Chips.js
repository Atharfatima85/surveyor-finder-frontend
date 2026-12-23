import { StyleSheet, View } from 'react-native';

import { colors, radius } from '../theme';
import { Text } from './Text';

export function Chips({ items }) {
  return (
    <View style={styles.list}>
      {items.map((item) => <Text key={item} variant="small" color="greenDark" style={styles.chip}>{item}</Text>)}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { paddingHorizontal: 9, paddingVertical: 3, overflow: 'hidden', backgroundColor: colors.mint, borderRadius: radius.chip },
});
