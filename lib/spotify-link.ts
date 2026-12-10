import { useEffect } from 'react';
import { toast } from 'sonner';

/** Must match RETURN_TO_COOKIE in synctunez-server's SpotifyLinkRoutes.kt. */
const RETURN_TO_COOKIE = 'spotify_return_to';

/**
 * Starts the Spotify account-link OAuth flow. Remembers the current page in a
 * short-lived cookie so the backend can send the user back here afterwards,
 * with `?spotify=linked|error|unauthorized` appended.
 */
export function startSpotifyLink() {
  rememberSpotifyReturnPath();
  window.location.href = '/api/link/spotify';
}

/** Records the current page as the post-link destination (for plain `<a href="/api/link/spotify">` links). */
export function rememberSpotifyReturnPath() {
  document.cookie = `${RETURN_TO_COOKIE}=${encodeURIComponent(window.location.pathname)}; path=/; max-age=600; samesite=lax`;
}

const RESULT_MESSAGES: Record<string, { type: 'success' | 'error'; text: string }> = {
  linked: { type: 'success', text: 'Spotify account linked' },
  error: { type: 'error', text: "Couldn't link your Spotify account. Please try again." },
  unauthorized: { type: 'error', text: 'Please sign in before linking Spotify.' },
};

/**
 * Shows a toast for the `?spotify=` result the backend appends after linking,
 * then removes the parameter from the URL so a reload doesn't repeat it.
 */
export function useSpotifyLinkResult() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const result = url.searchParams.get('spotify');
    if (!result) return;

    const message = RESULT_MESSAGES[result];
    if (message) toast[message.type](message.text);

    url.searchParams.delete('spotify');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }, []);
}
