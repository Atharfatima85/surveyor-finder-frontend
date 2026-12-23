import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';

import { formatMiles } from '../lib/format';
import { colors, fonts } from '../theme';
import { Text } from './Text';

const TURN_MS = 8000;

/** One slow rotation, shared by all circles on the screen. It stands still when the phone asks for less motion. */
export function useSlowRotation() {
  const [turn] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const rotation = Animated.loop(
      Animated.timing(turn, { toValue: 1, duration: TURN_MS, easing: Easing.linear, useNativeDriver: Platform.OS !== 'web', isInteraction: false }),
    );
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (active && !reduced) rotation.start();
    });
    return () => {
      active = false;
      rotation.stop();
    };
  }, [turn]);

  return turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
}

export function DistanceCircle({ miles, rotation }) {
  return (
    <View accessible accessibilityLabel={`${formatMiles(miles)} miles away`} style={styles.circle}>
      <Animated.View style={[styles.ring, { transform: [{ rotate: rotation }] }]} />
      <View style={styles.core}>
        <Text color="greenDark" maxFontSizeMultiplier={1.15} style={styles.miles}>{formatMiles(miles)}</Text>
        <Text variant="caption" color="green" maxFontSizeMultiplier={1.15} style={styles.unit}>miles</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { width: 86, height: 86, alignItems: 'center', justifyContent: 'center' },
  ring: { ...StyleSheet.absoluteFill, borderWidth: 3, borderStyle: 'dashed', borderColor: colors.green, borderRadius: 43 },
  core: {
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.mint,
    borderWidth: 1.5,
    borderColor: colors.mintLine,
    borderRadius: 35,
  },
  miles: { fontFamily: fonts.heavy, fontSize: 19, lineHeight: 22, fontVariant: ['tabular-nums'] },
  unit: { fontSize: 11, lineHeight: 13, letterSpacing: 0.4 },
});
