import { router } from 'expo-router';
import { useRef, useState } from 'react';

import { AuthScreen } from '../components/AuthScreen';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { ErrorNotice } from '../components/Notice';
import { PrivacyLink } from '../components/PrivacyLink';
import { useSubmit } from '../hooks/useSubmit';
import { signUp } from '../lib/api';
import { check } from '../lib/validate';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ name: ['name', name], email: ['email', email], password: ['newPassword', password] });
    const account = await signUp({ name, email, password });
    router.push({
      pathname: '/verify',
      params: { token: account.verificationToken, email: account.email, sent: account.emailSent ? 'yes' : 'failed' },
    });
  });

  return (
    <AuthScreen title="Create an account" subtitle="Search for surveyors, or add your own listing.">
      <Field
        label="Name"
        icon="user"
        value={name}
        onChangeText={setName}
        error={fields.name}
        autoComplete="name"
        textContentType="name"
        autoCapitalize="words"
        maxLength={100}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <Field
        ref={emailRef}
        label="Email address"
        icon="mail"
        placeholder="Enter your email"
        hint="We send a code to this address."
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
      <Button title="Create account" onPress={submit} busy={busy} />
      {error?.code === 'EMAIL_TAKEN' && (
        <Button title="Sign in instead" kind="secondary" onPress={() => router.replace({ pathname: '/sign-in', params: { email } })} />
      )}
      <PrivacyLink />
    </AuthScreen>
  );
}
