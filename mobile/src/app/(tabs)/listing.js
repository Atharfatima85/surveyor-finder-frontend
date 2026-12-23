import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { ListingDetails } from '../../components/ListingDetails';
import { ErrorState, Loading, StateView } from '../../components/StateView';
import { TabScreen } from '../../components/TabScreen';
import { useListing } from '../../hooks/useListing';

const openForm = () => router.push('/listing-form');

export default function Listing() {
  const { data: listing, error, isPending, isFetching, refetch } = useListing();
  const [pulling, setPulling] = useState(false);

  // An administrator may have approved the listing in the meantime.
  useFocusEffect(useCallback(() => { refetch(); }, [refetch]));

  const pull = async () => {
    setPulling(true);
    await refetch();
    setPulling(false);
  };

  return (
    <TabScreen title="My listing" version={listing && `${listing.status} ${listing.version}`} refreshing={pulling} onRefresh={pull}>
      {isPending && <Loading label="Loading your listing" />}
      {error && <ErrorState error={error} onRetry={refetch} busy={isFetching} />}
      {listing === null && (
        <StateView
          title="Are you a surveyor?"
          message="Add your listing so that people near you can find and call you. We check every new listing before it appears in search."
          action="Create my listing"
          onAction={openForm}
        />
      )}
      {listing && <ListingDetails listing={listing} onEdit={openForm} />}
    </TabScreen>
  );
}
