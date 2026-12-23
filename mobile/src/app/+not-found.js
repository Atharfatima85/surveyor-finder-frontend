import { router } from 'expo-router';

import { FormScreen } from '../components/FormScreen';
import { StateView } from '../components/StateView';
import { useSession } from '../context/session';

export default function NotFound() {
  const { status } = useSession();
  return (
    <FormScreen>
      <StateView
        title="This page does not exist"
        action="Go to the start"
        onAction={() => router.replace(status === 'in' ? '/' : '/welcome')}
      />
    </FormScreen>
  );
}
