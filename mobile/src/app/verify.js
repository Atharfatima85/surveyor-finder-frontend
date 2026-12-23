import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { AuthScreen } from '../components/AuthScreen';
import { Button } from '../components/Button';
import { CodeField } from '../components/CodeField';
import { ErrorNotice, Notice } from '../components/Notice';
import { ResendCode } from '../components/ResendCode';
import { Text } from '../components/Text';
import { useSession } from '../context/session';
import { useSubmit } from '../hooks/useSubmit';
import { resendCode } from '../lib/api';
import { check } from '../lib/validate';

// sent: "yes" and "failed" after signing up, "earlier" when an unconfirmed person signs in
export default function Verify() {
  const { token, email, sent } = useLocalSearchParams();
  const { verifyEmail } = useSession();
  const [code, setCode] = useState('');
  const { busy, error, fields, run } = useSubmit();

  const submit = (value) => run(async () => {
    check({ code: ['code', value] });
    await verifyEmail(token, value);
  });

  if (!token) return <Redirect href="/welcome" />;
  return (
    <AuthScreen title="Confirm your email">
      {sent === 'yes' && <Text>We sent a code to {email}. It works for 15 minutes. If it is not there, look in your spam folder.</Text>}
      {sent === 'earlier' && <Text>Your email address {email} is not confirmed yet. Enter the code we sent you, or ask for a new one.</Text>}
      {sent === 'failed' && (
        <Notice tone="error">{`We could not send a code to ${email} just now. If you already have one, enter it. If not, ask for a new code.`}</Notice>
      )}
      <CodeField value={code} onChange={setCode} onComplete={submit} error={fields.code} autoFocus={sent !== 'failed'} />
      <ErrorNotice error={error} />
      <Button title="Confirm email" onPress={() => submit(code)} busy={busy} />
      {error?.code === 'VERIFICATION_EXPIRED' && (
        <Button title="Go to sign in" kind="secondary" onPress={() => router.replace({ pathname: '/sign-in', params: { email } })} />
      )}
      <ResendCode justSent={sent === 'yes'} onResend={() => resendCode(token)} sentMessage="We sent a code." />
    </AuthScreen>
  );
}
