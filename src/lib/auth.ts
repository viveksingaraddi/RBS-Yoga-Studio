import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { Role } from '@prisma/client';
import { requireSecret } from '@/env';

/**
 * Resolved lazily so the module can be imported at build time without the
 * secret being present; the throw happens on first use instead.
 */
let cachedJwtSecret: string | null = null;
function jwtSecret(): string {
  if (!cachedJwtSecret) {
    cachedJwtSecret = requireSecret('JWT_SECRET', 'signing and verifying session tokens');
  }
  return cachedJwtSecret;
}

const TOKEN_NAME = 'rbs_yoga_session';

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role: Role;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: TokenPayload, expiresIn: string = '7d'): string {
  return jwt.sign(payload, jwtSecret(), { expiresIn } as jwt.SignOptions);
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, jwtSecret()) as TokenPayload;
  } catch {
    return null;
  }
}

export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: '/',
  });
}

export async function removeAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_NAME);
}

export const getCurrentUser = cache(async (): Promise<TokenPayload | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
});
