import { StyleSheet, Switch, View } from 'react-native';

import { useDeleteListing, useSetAvailability } from '../hooks/useListing';
import { confirm } from '../lib/confirm';
import { formatPhone } from '../lib/format';
import { colors, radius } from '../theme';
import { Button } from './Button';
import { Chips } from './Chips';
import { ErrorNotice, Notice } from './Notice';
import { Text } from './Text';

function Status({ listing }) {
  if (listing.status === 'pending') {
    return <Notice tone="waiting" title="Waiting for approval">We are checking your listing. People cannot find it in search yet.</Notice>;
  }
  if (listing.status === 'rejected') {
    return <Notice tone="error" title="Needs a change">{`${listing.rejectionReason ?? 'Please check your details.'}\n\nEdit your listing to send it again.`}</Notice>;
  }
  return listing.isAvailable
    ? <Notice tone="ok" title="Live">People can find you in search.</Notice>
    : <Notice title="Hidden">Your listing is approved, but hidden from search because you are not available.</Notice>;
}

function Detail({ label, children }) {
  return (
    <View accessible style={styles.detail}>
      <Text variant="caption" color="soft">{label}</Text>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </View>
  );
}

export function ListingDetails({ listing, onEdit }) {
  const availability = useSetAvailability();
  const removal = useDeleteListing();

  const remove = async () => {
    const agreed = await confirm({
      title: 'Delete your listing?',
      message: 'People will no longer find you in search. You can create a new listing later, which needs approval again.',
      action: 'Delete',
      destructive: true,
    });
    if (agreed) removal.mutate();
  };

  return (
    <View style={styles.wrap}>
      <Status listing={listing} />

      <View style={styles.availability}>
        <View style={styles.availabilityText}>
          <Text variant="strong">Available for work</Text>
          <Text variant="small" color="soft">Switch this off to hide your listing from search.</Text>
        </View>
        <Switch
          accessibilityLabel="Available for work"
          value={availability.isPending ? availability.variables : listing.isAvailable}
          onValueChange={(value) => availability.mutate(value)}
          disabled={availability.isPending || removal.isPending}
          trackColor={{ true: colors.green, false: '#8A968D' }}
          thumbColor={colors.white}
          activeThumbColor={colors.white}
          ios_backgroundColor="#8A968D"
        />
      </View>
      <ErrorNotice error={availability.error} />

      <View style={styles.details}>
        <Detail label="Name">{listing.name}</Detail>
        <Detail label="Phone">{formatPhone(listing.phone)}</Detail>
        <Detail label="Address">{`${listing.address}\n${listing.postcode}`}</Detail>
        <Detail label="Areas covered">{listing.areas.length ? <Chips items={listing.areas} /> : 'None added'}</Detail>
        <Detail label={`Working days (${listing.availableDays.length} days a week)`}><Chips items={listing.availableDays} /></Detail>
        <Detail label="Working shifts"><Chips items={listing.timeSlots} /></Detail>
      </View>
      <Text variant="small" color="soft">
        People who search see your name, phone number, half postcode, areas, days and times. Only you and our administrators see your address.
      </Text>

      <Button title="Edit listing" icon="edit-2" onPress={onEdit} disabled={removal.isPending} />
      <ErrorNotice error={removal.error} />
      <Button title="Delete listing" icon="trash-2" kind="dangerQuiet" onPress={remove} busy={removal.isPending} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 16 },
  availability: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 14, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.panel },
  availabilityText: { flex: 1, gap: 2 },
  details: { gap: 14, padding: 14, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.panel },
  detail: { gap: 4 },
});
