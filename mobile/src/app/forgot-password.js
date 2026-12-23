import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { AuthScreen } from '../components/AuthScreen';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { ErrorNotice } from '../components/Notice';
import { useSubmit } from '../hooks/useSubmit';
import { forgotPassword } from '../lib/api';
import { check } from '../lib/validate';

export default function ForgotPassword() {
  const params = useLocalSearchParams();
  const [email, setEmail] = useState(params.email ?? '');
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ email: ['email', email] });
    await forgotPassword(email);
    router.push({ pathname: '/reset-password', params: { email: email.trim() } });
  });

  return (
    <AuthScreen title="Forgot your password?" subtitle="Enter the email address of your account. We will send you a code to choose a new password.">
      <Field
        label="Email address"
        icon="mail"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        error={fields.email}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="username"
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={191}
        returnKeyType="send"
        onSubmitEditing={submit}
      />
      <ErrorNotice error={error} />
      <Button title="Send code" onPress={submit} busy={busy} />
    </AuthScreen>
  );
}
