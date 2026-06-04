/**
 * Deterministic certificate / serial number generator.
 * Format: LU-YYYY-XXXXXX  (e.g. LU-2026-7F3A91)
 *
 * Derived from the Stripe session id so the same order always yields the same
 * serial — this is what gets printed on the purchase certificate attached to
 * the confirmation email (see /api/webhook).
 */
export function serialFromSessionId(sessionId: string, year = new Date().getFullYear()): string {
  let hash = 0;
  for (let i = 0; i < sessionId.length; i++) {
    hash = (hash * 31 + sessionId.charCodeAt(i)) >>> 0;
  }
  const code = hash.toString(16).toUpperCase().padStart(6, "0").slice(-6);
  return `LU-${year}-${code}`;
}
