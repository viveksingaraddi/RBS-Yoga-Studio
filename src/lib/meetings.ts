import crypto from 'crypto';
import { requireSecret } from '@/env';

const IV_LENGTH = 16;

/**
 * Derived lazily from JWT_SECRET (never a hardcoded default). Memoised so the
 * hash is computed once per process, and kept stable for the process lifetime
 * so previously encrypted values remain decryptable.
 */
let cachedSecretKey: Buffer | null = null;
function secretKey(): Buffer {
  if (!cachedSecretKey) {
    const secret = requireSecret('JWT_SECRET', 'encrypting live-session meeting URLs');
    if (!secret) {
      throw new Error('[meetings] JWT_SECRET is required to encrypt meeting URLs.');
    }
    cachedSecretKey = crypto.createHash('sha256').update(secret).digest();
  }
  return cachedSecretKey;
}

export function isValidMeetingUrl(url: string): boolean {
  return validateMeetingUrl(url).isValid;
}

/** Hostnames we accept for live-session meeting links. */
const MEETING_HOSTS = new Set(['meet.google.com']);
const ZOOM_SUFFIX = 'zoom.us';

function isKnownMeetingHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (MEETING_HOSTS.has(h)) return true;
  if (h === ZOOM_SUFFIX || h.endsWith(`.${ZOOM_SUFFIX}`)) return true;
  return false;
}

/**
 * Validates a meeting URL server-side.
 */
export function validateMeetingUrl(url: string): {
  isValid: boolean;
  provider: 'GOOGLE_MEET' | 'ZOOM' | 'CUSTOM';
  error?: string;
} {
  if (!url || typeof url !== 'string') {
    return { isValid: false, provider: 'CUSTOM', error: 'Meeting URL is required.' };
  }

  const trimmed = url.trim();

  // Basic URL structure check
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { isValid: false, provider: 'CUSTOM', error: 'Invalid URL format.' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { isValid: false, provider: 'CUSTOM', error: 'URL must use HTTPS protocol.' };
  }

  // Google Meet validation
  if (parsed.hostname === 'meet.google.com') {
    const path = parsed.pathname.replace(/^\//, '');
    if (path.length > 0) {
      return { isValid: true, provider: 'GOOGLE_MEET' };
    }
    return { isValid: false, provider: 'GOOGLE_MEET', error: 'Invalid Google Meet meeting code.' };
  }

  // Zoom validation
  if (parsed.hostname.endsWith('zoom.us')) {
    return { isValid: true, provider: 'ZOOM' };
  }

  // Anything else is rejected: an instructor can only publish meeting links to
  // hosts we trust, not arbitrary origin URLs that could phish attendees.
  if (!isKnownMeetingHost(parsed.hostname)) {
    return { isValid: false, provider: 'CUSTOM', error: `Unrecognised meeting host: ${parsed.hostname}` };
  }

  return { isValid: true, provider: 'CUSTOM' };
}

/**
 * Encrypts a meeting URL for safe storage in PostgreSQL.
 * AES-256-GCM — authenticated encryption; any tampering fails the tag check.
 * Format: `iv:authTag:ciphertext` (all hex).
 */
export function encryptMeetingUrl(plainText: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-gcm', secretKey(), iv);
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

/**
 * Decrypts a protected meeting URL.
 * Returns `null` on any failure — tampered/invalid ciphertext must never
 * silently return garbage. A bare unencrypted value passes through.
 *
 * `parts.length === 2` values (`iv:ciphertext`) are legacy AES-256-CBC written
 * by an earlier version; decrypted best-effort so existing rows keep working.
 */
export function decryptMeetingUrl(encryptedText: string): string | null {
  try {
    const parts = encryptedText.split(':');
    const key = secretKey();

    // Current format: GCM iv:authTag:ciphertext
    if (parts.length === 3) {
      const iv = Buffer.from(parts[0], 'hex');
      const authTag = Buffer.from(parts[1], 'hex');
      const encrypted = parts[2];
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(authTag);
      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      return decrypted;
    }

    // Legacy format: CBC iv:ciphertext
    if (parts.length === 2) {
      const iv = Buffer.from(parts[0], 'hex');
      const encrypted = parts[1];
      const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      return decrypted;
    }

    // Not encrypted at all.
    return encryptedText;
  } catch {
    return null;
  }
}
