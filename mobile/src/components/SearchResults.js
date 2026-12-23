import { Linking, StyleSheet, View } from 'react-native';

import { useAnnounce } from '../hooks/useAnnounce';
import { fonts } from '../theme';
import { useSlowRotation } from './DistanceCircle';
import { Notice } from './Notice';
import { StateView } from './StateView';
import { SurveyorCard } from './SurveyorCard';
import { Text } from './Text';

const MAX_RESULTS = 25; // the server sends no more than this

function headingFor(count, place) {
  if (count === MAX_RESULTS) return `The ${count} nearest surveyors to ${place}`;
  return `Found ${count} ${count === 1 ? 'surveyor' : 'surveyors'} near ${place}`;
}

const openMapCredit = () => Linking.openURL('https://www.openstreetmap.org/copyright').catch(() => {});

export function SearchResults({ answer, filtered, onClearFilters }) {
  const { place, distanceType, results } = answer;
  const heading = headingFor(results.length, place);
  const rotation = useSlowRotation();
  useAnnounce(results.length ? heading : undefined);

  if (!results.length) {
    return (
      <StateView
        title={`No surveyors found near ${place}`}
        message={filtered ? 'Nobody works on that day and time.' : 'There are no available surveyors at the moment. Please try again later.'}
        action={filtered ? 'Clear filters' : undefined}
        onAction={onClearFilters}
      />
    );
  }

  return (
    <View style={styles.results}>
      <View accessibilityLiveRegion="polite">
        <Text variant="heading" color="green" style={styles.count}>{heading}</Text>
        {distanceType === 'road' && <Text variant="small" color="soft">Driving distance, nearest first</Text>}
      </View>
      {distanceType === 'straight' && (
        <Notice tone="waiting">Driving distances are not available right now. These distances are in a straight line.</Notice>
      )}
      {results.map((surveyor, index) => (
        <SurveyorCard key={surveyor.id} surveyor={surveyor} place={place} nearest={index === 0} rotation={rotation} />
      ))}
      <Text variant="small" color="soft" accessibilityRole="link" onPress={openMapCredit} style={styles.credit}>
        Places and routes: © <Text variant="small" color="green" style={styles.link}>OpenStreetMap contributors</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  results: { gap: 14 },
  count: { fontFamily: fonts.bold },
  credit: { paddingVertical: 12 },
  link: { textDecorationLine: 'underline' },
});
