import { View } from 'react-native';

import { useCountdown } from '../hooks/useCountdown';
import { useSubmit } from '../hooks/useSubmit';
import { Button } from './Button';
import { ErrorNotice } from './Notice';
import { Text } from './Text';

const WAIT_SECONDS = 60;

/** The server sends at most one code per minute. */
export function ResendCode({ justSent, onResend, sentMessage }) {
  const [secondsLeft, startCountdown] = useCountdown(justSent ? WAIT_SECONDS : 0);
  const { busy, error, run } = useSubmit();

  const resend = () => run(async () => {
    try {
      await onResend();
      startCountdown(WAIT_SECONDS);
    } catch (problem) {
      if (problem.code === 'CODE_JUST_SENT') startCountdown(WAIT_SECONDS);
      throw problem;
    }
  });

  return (
    <View style={{ gap: 12 }}>
      <ErrorNotice error={secondsLeft > 0 ? null : error} />
      {secondsLeft > 0
        ? <Text color="soft">{sentMessage} You can ask for another code in {secondsLeft} seconds.</Text>
        : <Button title="Send a new code" kind="secondary" onPress={resend} busy={busy} />}
    </View>
  );
}
