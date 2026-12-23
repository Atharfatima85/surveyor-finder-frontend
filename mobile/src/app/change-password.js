import { router } from 'expo-router';
import { useRef, useState } from 'react';

import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { FormScreen } from '../components/FormScreen';
import { ErrorNotice, Notice } from '../components/Notice';
import { Text } from '../components/Text';
import { useSubmit } from '../hooks/useSubmit';
import { changePassword } from '../lib/api';
import { check } from '../lib/validate';

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saved, setSaved] = useState(false);
  const newRef = useRef(null);
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ currentPassword: ['currentPassword', currentPassword], newPassword: ['newPassword', newPassword] });
    await changePassword(currentPassword, newPassword);
    setSaved(true);
  });

  if (saved) {
    return (
      <FormScreen>
        <Notice tone="ok">Your password is changed. All other devices are signed out.</Notice>
        <Button title="Done" onPress={() => router.back()} />
      </FormScreen>
    );
  }

  return (
    <FormScreen>
      <Text>All your other devices will be signed out. You stay signed in here.</Text>
      <Field
        label="Current password"
        icon="lock"
        value={currentPassword}
        onChangeText={setCurrentPassword}
        error={fields.currentPassword}
        secret
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => newRef.current?.focus()}
      />
      <Field
        ref={newRef}
        label="New password"
        icon="lock"
        hint="At least 8 characters with a letter and a number."
        value={newPassword}
        onChangeText={setNewPassword}
        error={fields.newPassword}
        secret
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={submit}
      />
      <ErrorNotice error={error} />
      <Button title="Change password" onPress={submit} busy={busy} />
    </FormScreen>
  );
}
