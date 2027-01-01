import { useEffect, useState } from 'react';

/**
 * Minimal frontend-only router built on the History API.
 * Avoids adding a routing dependency for just a few organization auth routes.
 */

export function navigate(to: string) {
  if (window.location.pathname === to) return;
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function useRoute(): string {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    // Catch redirects fired by child effects before this listener was attached.
    setPath(window.location.pathname);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return path;
}
