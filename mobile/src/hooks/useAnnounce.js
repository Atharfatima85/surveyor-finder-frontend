import { useEffect } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/** Reads new text aloud on iOS. Android does this through accessibilityLiveRegion. */
export function useAnnounce(message) {
  useEffect(() => {
    if (message && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(message);
  }, [message]);
}
