import { useCallback, useRef, useState } from 'react';

import { fieldErrorsOf } from '../lib/errors';

const IDLE = { busy: false, error: null, fields: {} };

/** Runs one form action at a time and keeps its error. run() resolves to true when it worked. */
export function useSubmit() {
  const [state, setState] = useState(IDLE);
  const running = useRef(false);

  const run = useCallback(async (action) => {
    if (running.current) return false;
    running.current = true;
    setState({ ...IDLE, busy: true });
    try {
      await action();
      setState(IDLE);
      return true;
    } catch (error) {
      setState({ busy: false, error, fields: fieldErrorsOf(error) });
      return false;
    } finally {
      running.current = false;
    }
  }, []);

  return { ...state, run };
}
