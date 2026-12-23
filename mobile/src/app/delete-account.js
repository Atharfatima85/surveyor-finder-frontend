import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { FormScreen } from '../components/FormScreen';
import { ErrorNotice, Notice } from '../components/Notice';
import { useSession } from '../context/session';
import { useSubmit } from '../hooks/useSubmit';
import { check } from '../lib/validate';

export default function DeleteAccount() {
  const { user, deleteAccount } = useSession();
  const [password, setPassword] = useState('');
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ password: ['currentPassword', password] });
    await deleteAccount(password);
  });

  return (
    <FormScreen>
      <Notice tone="error" title="This cannot be undone">
        {`We delete the account ${user.email} at once, together with your surveyor listing if you have one.`}
      </Notice>
      <Field
        label="Your password"
        icon="lock"
        hint="Enter it to confirm that this is your account."
        value={password}
        onChangeText={setPassword}
        error={fields.password}
        secret
        autoComplete="current-password"
        textContentType="password"
      />
      <ErrorNotice error={error} />
      <Button title="Delete my account" kind="danger" onPress={submit} busy={busy} />
      <Button title="Keep my account" kind="secondary" onPress={() => router.back()} disabled={busy} />
    </FormScreen>
  );
}
