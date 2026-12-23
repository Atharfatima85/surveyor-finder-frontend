import { Pressable, StyleSheet, View } from 'react-native';

import { DAYS, SLOTS } from '../lib/schedule';
import { colors, fonts, radius, TARGET } from '../theme';
import { FieldFrame } from './Field';
import { Text } from './Text';

const SHORTCUTS = [
  { title: 'Weekdays', days: DAYS.slice(0, 5) },
  { title: 'Weekends', days: DAYS.slice(5) },
  { title: 'All 7 days', days: DAYS },
];

function Pills({ options, selected, error, onChange, shorten = (option) => option }) {
  const toggle = (option) =>
    onChange(options.filter((item) => (item === option ? !selected.includes(item) : selected.includes(item))));
  return (
    <View style={styles.pills}>
      {options.map((option) => {
        const checked = selected.includes(option);
        return (
          <Pressable
            key={option}
            accessibilityRole="checkbox"
            accessibilityLabel={option}
            accessibilityState={{ checked }}
            aria-checked={checked}
            onPress={() => toggle(option)}
            style={[styles.pill, error && styles.wrong, checked && styles.checked]}
          >
            <Text variant="strong" color={checked ? 'white' : 'label'} style={styles.pillText}>{shorten(option)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function DaysPicker({ selected, error, onChange }) {
  return (
    <View style={styles.panel}>
      <FieldFrame label={`Working days (${selected.length} ${selected.length === 1 ? 'day' : 'days'})`} error={error}>
        <View style={styles.shortcuts}>
          {SHORTCUTS.map(({ title, days }) => (
            <Pressable key={title} accessibilityRole="button" onPress={() => onChange(days)} style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]}>
              <Text variant="small" color="green" style={styles.shortcutText}>{title}</Text>
            </Pressable>
          ))}
        </View>
        <Pills options={DAYS} selected={selected} error={error} onChange={onChange} shorten={(day) => day.slice(0, 3)} />
      </FieldFrame>
    </View>
  );
}

export function ShiftsPicker({ selected, error, onChange }) {
  return (
    <View style={styles.panel}>
      <FieldFrame label="Working shifts" error={error}>
        <Pills options={SLOTS} selected={selected} error={error} onChange={onChange} />
      </FieldFrame>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { padding: 14, backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.panel },
  shortcuts: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  shortcut: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10, backgroundColor: colors.white, borderWidth: 1, borderColor: '#C9D8CC', borderRadius: 8 },
  shortcutText: { fontFamily: fonts.semibold },
  pressed: { backgroundColor: colors.mint },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: { minWidth: 60, minHeight: TARGET, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.fieldLine, borderRadius: 8 },
  pillText: { fontSize: 15, lineHeight: 21 },
  wrong: { borderColor: colors.red },
  checked: { backgroundColor: colors.green, borderColor: colors.green },
});
