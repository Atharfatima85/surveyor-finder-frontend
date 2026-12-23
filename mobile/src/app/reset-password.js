import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';

import { AuthScreen } from '../components/AuthScreen';
import { Button } from '../components/Button';
import { CodeField } from '../components/CodeField';
import { Field } from '../components/Field';
import { ErrorNotice } from '../components/Notice';
import { ResendCode } from '../components/ResendCode';
import { Text } from '../components/Text';
import { useSubmit } from '../hooks/useSubmit';
import { forgotPassword, resetPassword } from '../lib/api';
import { check } from '../lib/validate';

export default function ResetPassword() {
  const { email } = useLocalSearchParams();
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ code: ['code', code], password: ['newPassword', password] });
    await resetPassword({ email, code, password });
    router.dismissTo({ pathname: '/sign-in', params: { email, reset: 'done' } });
  });

  if (!email) return <Redirect href="/welcome" />;
  return (
    <AuthScreen title="Choose a new password">
      <Text>If {email} has an account, a code is on its way. It works for 15 minutes. If it is not there, look in your spam folder.</Text>
      <CodeField value={code} onChange={setCode} onComplete={() => passwordRef.current?.focus()} error={fields.code} autoFocus />
      <Field
        ref={passwordRef}
        label="New password"
        icon="lock"
        hint="At least 8 characters with a letter and a number."
        value={password}
        onChangeText={setPassword}
        error={fields.password}
        secret
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={submit}
      />
      <ErrorNotice error={error} />
      <Button title="Save new password" onPress={submit} busy={busy} />
      <ResendCode justSent onResend={() => forgotPassword(email)} sentMessage="Nothing arrived?" />
    </AuthScreen>
  );
}
