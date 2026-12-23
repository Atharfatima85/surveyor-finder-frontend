import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, TARGET } from '../theme';
import { Button } from './Button';
import { Field } from './Field';
import { Text } from './Text';

/** Adds what was typed ("Hackney, E2") to the areas, without duplicates. */
export function addAreas(areas, text) {
  const added = text.split(',').map((area) => area.trim().replace(/\s+/g, ' ')).filter(Boolean);
  return added.reduce(
    (all, area) => (all.some((known) => known.toLowerCase() === area.toLowerCase()) ? all : [...all, area]),
    areas,
  );
}

export function AreasField({ areas, text, error, onChangeAreas, onChangeText }) {
  const add = () => {
    onChangeAreas(addAreas(areas, text));
    onChangeText('');
  };
  return (
    <View style={styles.wrap}>
      <Field
        label="Areas covered (optional)"
        hint="Towns, districts or half postcodes, up to 20. Separate them with commas."
        error={error}
        value={text}
        onChangeText={onChangeText}
        onSubmitEditing={add}
        submitBehavior="submit"
        returnKeyType="done"
        maxLength={300}
        placeholder="Whitechapel, Aldgate, E1"
      />
      <Button title="Add area" kind="secondary" onPress={add} disabled={!text.trim()} style={styles.add} />
      {areas.length > 0 && (
        <View style={styles.list}>
          {areas.map((area) => (
            <Pressable
              key={area}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${area}`}
              onPress={() => onChangeAreas(areas.filter((item) => item !== area))}
              style={styles.area}
            >
              <Text color="greenDark" style={styles.name}>{area}</Text>
              <Feather name="x" size={17} color={colors.greenDark} />
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  add: { alignSelf: 'flex-start' },
  list: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  area: {
    minHeight: TARGET,
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    backgroundColor: colors.mint,
    borderRadius: radius.round,
  },
  name: { flexShrink: 1 },
});
