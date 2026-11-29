import { NextResponse } from 'next/server';
import type { Role } from '@prisma/client';
import { getCurrentUser, type TokenPayload } from '@/lib/auth';

export type GuardResult =
  | { ok: true; user: TokenPayload }
  | { ok: false; response: NextResponse };

/**
 * Single authorisation gate for API routes.
 *
 * Replace the copy-pasted `getCurrentUser() + role check` boilerplate with:
 *
 *   const auth = await requireRole('ADMIN');
 *   if (!auth.ok) return auth.response;
 *   const user = auth.user;
 *
 * - no arguments  -> any authenticated caller
 * - with roles     -> authenticated AND holding one of the listed roles
 *
 * Distinguishes 401 (no/invalid session) from 403 (wrong role) so clients can
 * react appropriately instead of treating everything as "logged out".
 */
export async function requireRole(...roles: Role[]): Promise<GuardResult> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      ),
    };
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: 'You do not have permission to perform this action' },
        { status: 403 }
      ),
    };
  }

  return { ok: true, user };
}

/**
 * Guard for machine-to-machine routes (cron, webhooks) authenticated by a
 * shared secret instead of a session cookie.
 */
export function requireSharedSecret(provided: string | null, envKey: string): GuardResult | null {
  const expected = process.env[envKey];
  if (!expected) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: 'Route is not configured' },
        { status: 503 }
      ),
    };
  }

  if (!provided || provided !== expected) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      ),
    };
  }

  return null;
}
