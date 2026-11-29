/**
 * Payment mode detection — safe to import from client and server code.
 *
 * Simulation ("mock") payments let local development work without a funded
 * Razorpay account. They must never be reachable in production: a forged
 * `test_verified` signature would otherwise activate memberships for free.
 *
 * Precedence:
 *   1. `NEXT_PUBLIC_RAZORPAY_MOCK_MODE` explicit true/false (build-inlined)
 *   2. production  -> always real
 *   3. otherwise   -> mock unless a live key is configured
 */
export function isMockPayments(): boolean {
  const explicit = process.env.NEXT_PUBLIC_RAZORPAY_MOCK_MODE;
  if (explicit === 'true') return true;
  if (explicit === 'false') return false;

  if (process.env.NODE_ENV === 'production') return false;

  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '';
  return !keyId.startsWith('rzp_live_');
}

/** Literal strings the simulated checkout posts in place of a Razorpay signature. */
export const MOCK_SIGNATURES = new Set(['test_verified', 'mock_verified']);

export function isMockSignature(signature: string): boolean {
  return MOCK_SIGNATURES.has(signature) || signature.startsWith('mock_sig_');
}
