import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { api } from '../lib/api';

const KEY = ['listing'];

export const useListing = () =>
  useQuery({ queryKey: KEY, queryFn: async ({ signal }) => (await api('/listing', { signal })).listing });

/** Saves something about the listing and shows the server's answer everywhere. */
function useListingChange(request) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (value) => {
      await queryClient.cancelQueries({ queryKey: KEY }); // an older answer must not replace the new one
      return (await request(value)).listing ?? null;
    },
    onSuccess: (listing) => {
      queryClient.setQueryData(KEY, listing);
      queryClient.removeQueries({ queryKey: ['search'], type: 'inactive' });
    },
  });
}

export const useSaveListing = () => useListingChange((values) => api('/listing', { method: 'PUT', body: values }));
export const useSetAvailability = () =>
  useListingChange((isAvailable) => api('/listing/availability', { method: 'PATCH', body: { isAvailable } }));
export const useDeleteListing = () => useListingChange(() => api('/listing', { method: 'DELETE' }));
