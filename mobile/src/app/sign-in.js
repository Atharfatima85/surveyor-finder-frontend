import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';

import { AuthScreen } from '../components/AuthScreen';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { ErrorNotice, Notice } from '../components/Notice';
import { useSession } from '../context/session';
import { useSubmit } from '../hooks/useSubmit';
import { check } from '../lib/validate';

export default function SignIn() {
  const { email = '', reset } = useLocalSearchParams();
  // A new address, for example after choosing a new password, starts the form again.
  return <SignInForm key={email} initialEmail={email} passwordChanged={reset === 'done'} />;
}

function SignInForm({ initialEmail, passwordChanged }) {
  const { signIn } = useSession();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ email: ['email', email], password: ['currentPassword', password] });
    try {
      await signIn(email, password);
    } catch (problem) {
      if (problem.code !== 'EMAIL_NOT_VERIFIED') throw problem;
      const { verificationToken, email: address } = problem.details;
      router.push({ pathname: '/verify', params: { token: verificationToken, email: address, sent: 'earlier' } });
    }
  });

  return (
    <AuthScreen title="Sign In" subtitle="Sign in with your account to search for surveyors.">
      {passwordChanged && <Notice tone="ok">Your password is changed. Sign in with the new one.</Notice>}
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
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <Field
        ref={passwordRef}
        label="Password"
        icon="lock"
        value={password}
        onChangeText={setPassword}
        error={fields.password}
        secret
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={submit}
      />
      <ErrorNotice error={error} />
      <Button title="Sign In" onPress={submit} busy={busy} />
      <Button title="Forgot your password?" kind="link" onPress={() => router.push({ pathname: '/forgot-password', params: { email } })} />
    </AuthScreen>
  );
}
