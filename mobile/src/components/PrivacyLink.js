import { useState } from 'react';
import { Linking } from 'react-native';

import { PRIVACY_URL } from '../lib/api';
import { Button } from './Button';
import { Text } from './Text';

export function PrivacyLink() {
  const [failed, setFailed] = useState(false);
  const open = () => Linking.openURL(PRIVACY_URL).catch(() => setFailed(true));
  return (
    <>
      <Button title="Read the privacy page" kind="link" accessibilityRole="link" onPress={open} />
      {failed && <Text variant="small" color="red">We could not open {PRIVACY_URL}</Text>}
    </>
  );
}
