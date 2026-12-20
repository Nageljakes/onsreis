import { useEffect, useState } from 'react';
import type { Photo } from '../../types';

/**
 * Object URL for a stored photo blob. Created in an effect and revoked on cleanup,
 * so URLs never leak — even under StrictMode double-invocation.
 *
 * Keyed on the photo id rather than the Blob instance: `useCollection` re-reads the
 * store on every change (e.g. a caption edit), which yields new Blob objects with the
 * same bytes. Re-keying on id avoids needless URL churn and image flicker.
 */
export function usePhotoUrl(photo: Photo | null | undefined): string | undefined {
  const id = photo?.id;
  const blob = photo?.blob;
  const [state, setState] = useState<{ id: string; url: string } | null>(null);

  useEffect(() => {
    if (!id || !blob) {
      setState(null);
      return;
    }
    const url = URL.createObjectURL(blob);
    setState({ id, url });
    return () => URL.revokeObjectURL(url);
    // blob is intentionally excluded — photo bytes are immutable for a given id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Never hand back a URL that belongs to a previous photo.
  return state && state.id === id ? state.url : undefined;
}
