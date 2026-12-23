import { usePreventRemove } from 'expo-router/react-navigation';
import { useState } from 'react';

import { confirm } from '../lib/confirm';

/** Asks before unsaved changes are lost. */
export function useLeaveWarning() {
  const [changed, setChanged] = useState(false);

  const stopWarning = usePreventRemove(changed, async ({ repeat }) => {
    const leave = await confirm({
      title: 'Leave without saving?',
      message: 'Your changes will be lost.',
      action: 'Leave',
      destructive: true,
    });
    if (!leave) return;
    setChanged(false);
    repeat();
  });

  return {
    markChanged: () => setChanged(true),
    markSaved: () => {
      setChanged(false);
      stopWarning();
    },
  };
}
