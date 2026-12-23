import { FormScreen } from '../components/FormScreen';
import { ListingForm } from '../components/ListingForm';
import { ErrorState, Loading } from '../components/StateView';
import { useSession } from '../context/session';
import { useListing } from '../hooks/useListing';
import { emptyListing } from '../lib/listing';

export default function ListingFormScreen() {
  const { user } = useSession();
  const { data: listing, error, isFetching, refetch } = useListing();

  if (listing !== undefined) return <ListingForm listing={listing} initial={listing ?? emptyListing(user.name)} />;
  return (
    <FormScreen>
      {error ? <ErrorState error={error} onRetry={refetch} busy={isFetching} /> : <Loading label="Loading your listing" />}
    </FormScreen>
  );
}
