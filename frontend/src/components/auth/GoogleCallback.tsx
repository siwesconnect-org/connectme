import { useEffect, useRef, useState } from 'react';
import { Link } from '../Link';
import { saveSession } from '../../services/api';
import type { AuthResponse } from '../../services/api';

function decodeBase64Url(value: string): string {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/** Finishes Google sign-in after the backend redirects back with the result in the URL fragment. */
export function GoogleCallback() {
  const [error, setError] = useState<string | null>(null);
  const handledRef = useRef(false);

  useEffect(() => {
    if (handledRef.current) return;
    handledRef.current = true;

    const hash = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : '';
    const encoded = new URLSearchParams(hash).get('result');

    if (!encoded) {
      setError('Google sign-in did not return a result. Please try again.');
      return;
    }

    try {
      const result = JSON.parse(decodeBase64Url(encoded)) as AuthResponse;
      if (!result.user || !result.session) {
        throw new Error('Missing session');
      }
      saveSession(result);
      const rolePath = result.user.role === 'ORGANIZATION' ? '/organization' : '/student';
      const target = `${rolePath}${result.profileCompleted ? '/dashboard' : '/complete-profile'}`;
      window.location.replace(target);
    } catch {
      setError('Could not complete Google sign-in. Please try again.');
    }
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-5 font-auth text-ink">
      <div className="w-full max-w-[420px] text-center">
        {error ? (
          <>
            <h1 className="text-[24px] font-bold tracking-tight text-oxford">Google sign-in failed</h1>
            <p role="alert" className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
              {error}
            </p>
            <div className="mt-6 flex flex-col gap-3 text-[15px] font-semibold">
              <Link to="/student/login" className="text-oxford underline-offset-2 hover:underline">
                Student sign in
              </Link>
              <Link to="/organization/login" className="text-oxford underline-offset-2 hover:underline">
                Organization sign in
              </Link>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-bold tracking-tight text-oxford">Signing you in...</h1>
            <p className="mt-3 text-[15px] text-ink-secondary">Please wait while we finish Google sign-in.</p>
          </>
        )}
      </div>
    </div>
  );
}
