import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { FormScreen } from '../components/FormScreen';
import { ErrorNotice } from '../components/Notice';
import { useSession } from '../context/session';
import { useSubmit } from '../hooks/useSubmit';
import { check } from '../lib/validate';

export default function ChangeName() {
  const { user, changeName } = useSession();
  const [name, setName] = useState(user.name);
  const { busy, error, fields, run } = useSubmit();

  const submit = () => run(async () => {
    check({ name: ['name', name] });
    await changeName(name);
    router.back();
  });

  return (
    <FormScreen>
      <Field
        label="Name"
        icon="user"
        hint="This is the name of your account. A surveyor listing has its own name."
        value={name}
        onChangeText={setName}
        error={fields.name}
        autoComplete="name"
        textContentType="name"
        autoCapitalize="words"
        maxLength={100}
        returnKeyType="done"
        onSubmitEditing={submit}
      />
      <ErrorNotice error={error} />
      <Button title="Save name" onPress={submit} busy={busy} />
    </FormScreen>
  );
}
