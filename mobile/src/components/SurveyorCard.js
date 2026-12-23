import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { formatDays, formatDuration, formatPhone, formatSlots } from '../lib/format';
import { colors, fonts, radius, shadow } from '../theme';
import { Button } from './Button';
import { Chips } from './Chips';
import { DistanceCircle } from './DistanceCircle';
import { Text } from './Text';

function Badge({ icon, children }) {
  return (
    <View style={styles.badge}>
      {icon && <Feather name={icon} size={12} color={colors.white} />}
      <Text variant="small" color="white" style={styles.badgeText}>{children}</Text>
    </View>
  );
}

function Place({ label, name }) {
  return (
    <View style={styles.place}>
      <Text variant="caption" color="label" maxFontSizeMultiplier={1.3} style={styles.placeLabel}>{label}</Text>
      <Text color="greenDark" numberOfLines={1} style={styles.placeName}>{name}</Text>
    </View>
  );
}

function Journey({ from, to, minutes }) {
  return (
    <View style={styles.journey}>
      <Place label="Search" name={from} />
      <View style={styles.drive}>
        <Feather name="arrow-right" size={16} color={colors.green} />
        {minutes !== null && <Text variant="small" color="greenDark" style={styles.duration}>{formatDuration(minutes)}</Text>}
      </View>
      <Place label="Surveyor" name={to} />
    </View>
  );
}

function ScheduleRow({ icon, children }) {
  return (
    <View style={styles.scheduleRow}>
      <Feather name={icon} size={16} color={colors.green} style={styles.scheduleIcon} />
      <Text variant="small" color="label" style={styles.scheduleText}>{children}</Text>
    </View>
  );
}

export function SurveyorCard({ surveyor, place, nearest, rotation }) {
  const [cannotCall, setCannotCall] = useState(false);
  const { name, phone, postcodeArea, areas, availableDays, timeSlots, distanceMiles, durationMinutes } = surveyor;
  const call = () => Linking.openURL(`tel:${phone}`).catch(() => setCannotCall(true));

  return (
    <View style={[styles.card, nearest && styles.nearest]}>
      <View style={styles.top}>
        <View style={styles.person}>
          <View style={styles.badges}>
            {nearest && <Badge icon="star">Nearest</Badge>}
            <Badge>Available</Badge>
          </View>
          <Text variant="heading">{name}</Text>
        </View>
        <DistanceCircle miles={distanceMiles} rotation={rotation} />
      </View>
      <Journey from={place} to={postcodeArea} minutes={durationMinutes} />
      <View style={styles.schedule}>
        <ScheduleRow icon="calendar">{formatDays(availableDays)}</ScheduleRow>
        <ScheduleRow icon="clock">{formatSlots(timeSlots)}</ScheduleRow>
      </View>
      {areas.length > 0 && <Chips items={areas} />}
      <Button icon="phone" title={`Call ${formatPhone(phone)}`} accessibilityLabel={`Call ${name}, ${formatPhone(phone)}`} onPress={call} />
      {cannotCall && <Text variant="small" color="red" accessibilityLiveRegion="polite">This device cannot make calls.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12, padding: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.card, boxShadow: shadow },
  nearest: { padding: 15, backgroundColor: colors.field, borderWidth: 2, borderColor: '#66BB6A' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  person: { flex: 1, gap: 6 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 9, paddingVertical: 2, backgroundColor: colors.green, borderRadius: radius.round },
  badgeText: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 18 },
  journey: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.panelLine, borderRadius: 10 },
  place: { flex: 1, minWidth: 0, alignItems: 'center', gap: 3 },
  placeLabel: { fontSize: 11, lineHeight: 15 },
  placeName: {
    maxWidth: '100%',
    paddingHorizontal: 8,
    paddingVertical: 3,
    overflow: 'hidden',
    fontFamily: fonts.bold,
    fontSize: 14,
    lineHeight: 20,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: '#C0D4C3',
    borderRadius: radius.chip,
  },
  drive: { alignItems: 'center', gap: 2 },
  duration: { paddingHorizontal: 6, overflow: 'hidden', fontFamily: fonts.bold, fontSize: 13, backgroundColor: colors.mint, borderRadius: 5 },
  schedule: { gap: 6, padding: 10, backgroundColor: colors.field, borderWidth: 1, borderColor: '#EAF0EB', borderRadius: radius.panel },
  scheduleRow: { flexDirection: 'row', gap: 8 },
  scheduleIcon: { marginTop: 2 },
  scheduleText: { flex: 1, fontFamily: fonts.semibold },
});
