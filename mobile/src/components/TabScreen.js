import { useEffect, useRef } from 'react';
import { RefreshControl, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, MAX_WIDTH } from '../theme';
import { Text } from './Text';

/** Goes back to the top when `version` changes, so that nobody misses news at the top of the page. */
export function TabScreen({ title, children, version, refreshing = false, onRefresh }) {
  const { top } = useSafeAreaInsets();
  const scroll = useRef(null);

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [version]);

  return (
    <ScrollView
      ref={scroll}
      style={styles.screen}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, { paddingTop: top + 20 }]}
      refreshControl={onRefresh && (
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} progressViewOffset={top} tintColor={colors.green} colors={[colors.green]} />
      )}
    >
      {title && <Text variant="title">{title}</Text>}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 16, paddingBottom: 32, gap: 16 },
});
