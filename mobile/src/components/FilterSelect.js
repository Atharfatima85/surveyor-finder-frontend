import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, MAX_WIDTH, TARGET } from '../theme';
import { Text } from './Text';

/** One choice from a list, or none (value null, shown as `anyLabel`). */
export function FilterSelect({ title, icon, anyLabel, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const { bottom } = useSafeAreaInsets();
  const close = () => setOpen(false);
  const choose = (option) => {
    close();
    onChange(option);
  };
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}: ${value ?? anyLabel}`}
        accessibilityHint="Opens the list of choices"
        onPress={() => setOpen(true)}
        style={[styles.select, value && styles.active]}
      >
        <Feather name={icon} size={16} color={colors.green} />
        <Text variant="small" color="label" style={styles.value}>{value ?? anyLabel}</Text>
        <Feather name="chevron-down" size={17} color={colors.green} />
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={close} statusBarTranslucent navigationBarTranslucent>
        <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Close the list" accessibilityRole="button" />
        <View accessibilityViewIsModal style={[styles.sheet, { paddingBottom: bottom + 12 }]}>
          <Text variant="heading" style={styles.title}>{title}</Text>
          <ScrollView accessibilityRole="radiogroup">
            {[null, ...options].map((option) => {
              const checked = option === value;
              return (
                <Pressable
                  key={option ?? anyLabel}
                  accessibilityRole="radio"
                  accessibilityState={{ checked }}
                  aria-checked={checked}
                  onPress={() => choose(option)}
                  style={({ pressed }) => [styles.option, pressed && styles.pressed]}
                >
                  <Feather name={checked ? 'check-circle' : 'circle'} size={20} color={colors.green} />
                  <Text variant={checked ? 'strong' : 'body'}>{option ?? anyLabel}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  select: {
    flex: 1,
    minHeight: TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.fieldLine,
    borderRadius: 9,
  },
  active: { borderColor: colors.green, backgroundColor: colors.mint },
  value: { flex: 1, fontFamily: fonts.semibold },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(10, 22, 14, 0.5)' },
  sheet: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    maxHeight: '85%',
    alignSelf: 'center',
    marginTop: 'auto',
    paddingTop: 20,
    backgroundColor: colors.white,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  title: { paddingHorizontal: 20, paddingBottom: 8 },
  option: { minHeight: TARGET, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 8 },
  pressed: { backgroundColor: colors.mint },
});
