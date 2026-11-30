import { useEffect, useRef, useState } from 'react';
import { submitAuth } from '../auth';

export function useAuthRequest(mode) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const request = useRef(null);

  useEffect(() => () => request.current?.abort(), []);

  function showError(message) {
    setFeedback({ error: true, message });
  }

  async function submit(credentials, onSuccess) {
    if (request.current) return;

    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setFeedback(null);

    try {
      const data = await submitAuth(mode, credentials, controller.signal);
      if (!controller.signal.aborted) await onSuccess(data);
    } catch (error) {
      if (!controller.signal.aborted) {
        showError(error instanceof Error ? error.message : 'No se pudo completar la solicitud.');
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return { pending, feedback, setFeedback, showError, submit };
}
