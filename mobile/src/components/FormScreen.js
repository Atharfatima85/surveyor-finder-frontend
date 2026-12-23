import { HeaderHeightContext } from 'expo-router/react-navigation';
import { useContext } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, MAX_WIDTH } from '../theme';

/**
 * A scrolling screen below a header that keeps the focused field above the keyboard: iOS moves the content itself,
 * on Android the view gets smaller and the system scrolls to the field.
 */
export function FormScreen({ children, scrollRef, style, contentStyle }) {
  const headerHeight = useContext(HeaderHeightContext) ?? 0;
  const { bottom } = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={[styles.screen, style]}
      behavior="padding"
      enabled={Platform.OS === 'android'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        ref={scrollRef}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'none'}
        contentContainerStyle={[styles.content, contentStyle, { paddingBottom: bottom + 32 }]}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', padding: 20, gap: 20 },
});
