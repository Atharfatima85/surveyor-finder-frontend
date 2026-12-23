import Feather from '@expo/vector-icons/Feather';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import { FilterSelect } from '../../components/FilterSelect';
import { SearchResults } from '../../components/SearchResults';
import { ErrorState, Loading, StateView } from '../../components/StateView';
import { TabScreen } from '../../components/TabScreen';
import { Text } from '../../components/Text';
import { api } from '../../lib/api';
import { fieldErrorsOf } from '../../lib/errors';
import { DAYS, SLOTS } from '../../lib/schedule';
import { colors, radius } from '../../theme';

function searchPath({ q, day, slot }) {
  const params = new URLSearchParams({ q });
  if (day) params.set('day', day);
  if (slot) params.set('slot', slot);
  return `/search?${params}`;
}

export default function Search() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState(null);
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [problem, setProblem] = useState(null);

  // The key holds the whole question, so an answer to an older one never shows up here.
  const search = useQuery({
    queryKey: ['search', query, day, slot],
    queryFn: ({ signal }) => api(searchPath({ q: query, day, slot }), { signal }),
    enabled: query !== null,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const filtered = Boolean(day || slot);
  const typed = text.trim().replace(/\s+/g, ' ');

  const submit = () => {
    if (typed.length < 2) {
      setProblem('Enter a postcode or address.');
      return;
    }
    Keyboard.dismiss();
    setProblem(null);
    if (typed !== query) setQuery(typed);
    else if (!search.isFetching) search.refetch();
  };

  // After the first search a filter works at once, for the address that is in the field now.
  const filter = (setFilter) => (value) => {
    setFilter(value);
    if (query !== null && typed.length >= 2) setQuery(typed);
  };

  const clearFilters = () => {
    setDay(null);
    setSlot(null);
  };

  return (
    <TabScreen>
      <View style={styles.hero}>
        <Text variant="caption" color="green">Nearest Surveyor</Text>
        <Text variant="title" style={styles.centered}>Find a surveyor near your property</Text>
        {query === null && (
          <Text color="soft" style={styles.centered}>Search by address to see driving distance and travel time to available surveyors.</Text>
        )}
      </View>
      <View style={styles.form}>
        <Field
          label="UK postcode or address"
          icon="map-pin"
          value={text}
          onChangeText={setText}
          error={problem ?? fieldErrorsOf(search.error).q}
          placeholder="SW1A 1AA or Whitechapel"
          autoCorrect={false}
          autoCapitalize="words"
          maxLength={200}
          returnKeyType="search"
          onSubmitEditing={submit}
        />
        <Button title="Find surveyors" icon="search" onPress={submit} style={styles.search} />
      </View>

      {query !== null && (
        <View style={styles.filterBar}>
          <View style={styles.filterTitle}>
            <Feather name="filter" size={16} color={colors.green} />
            <Text variant="strong" color="green">Filter by availability</Text>
          </View>
          <View style={styles.filters}>
            <FilterSelect title="Day" icon="calendar" anyLabel="Any day" options={DAYS} value={day} onChange={filter(setDay)} />
            <FilterSelect title="Shift" icon="clock" anyLabel="All shifts" options={SLOTS} value={slot} onChange={filter(setSlot)} />
          </View>
          {filtered && <Button title="Clear filters" icon="x" kind="dangerQuiet" onPress={clearFilters} />}
        </View>
      )}

      {query === null && (
        <View style={styles.empty}><Text color="soft" style={styles.centered}>Search an area or address to find nearby surveyors.</Text></View>
      )}
      {search.isFetching && <Loading label="Searching for surveyors" />}
      {search.isError && !search.isFetching && (
        search.error.code === 'PLACE_NOT_FOUND'
          ? <StateView title="Place not found" message={search.error.message} />
          : <ErrorState error={search.error} onRetry={() => search.refetch()} />
      )}
      {search.isSuccess && !search.isFetching && (
        <SearchResults answer={search.data} filtered={filtered} onClearFilters={clearFilters} />
      )}
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: 8, paddingTop: 8 },
  centered: { textAlign: 'center' },
  form: { gap: 12 },
  search: { borderRadius: radius.round },
  filterBar: { gap: 10, padding: 14, backgroundColor: colors.panel, borderWidth: 1.5, borderColor: colors.panelLine, borderRadius: radius.panel },
  filterTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  filters: { flexDirection: 'row', gap: 8 },
  empty: { padding: 18, borderWidth: 1, borderColor: colors.panelLine, borderRadius: radius.panel },
});
