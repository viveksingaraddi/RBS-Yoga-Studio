import crypto from 'crypto';
import { requireSecret } from '@/env';

interface SignedStreamUrlOptions {
  videoId: string;
  userId: string;
  expiresInSeconds?: number;
}

/** Lazily resolved; no hardcoded default exists to leak if the env var is absent. */
let cachedStreamSecret: string | null = null;
function streamSecret(): string {
  if (!cachedStreamSecret) {
    const secret = requireSecret('JWT_SECRET', 'signing private video playback tokens');
    if (!secret) throw new Error('[video-stream] JWT_SECRET is required to sign playback tokens.');
    cachedStreamSecret = secret;
  }
  return cachedStreamSecret;
}

function timingSafeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function generateStreamPlaybackUrl({
  videoId,
  userId,
  expiresInSeconds = 3600, // 1 hour token
}: SignedStreamUrlOptions): { playbackUrl: string; token: string; expiresAt: Date } {
  const expiresAt = new Date(Date.now() + expiresInSeconds * 1000);
  const accountId = process.env.CLOUDFLARE_STREAM_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_STREAM_API_TOKEN;

  // If Cloudflare Stream credentials are present, we generate signed token
  if (accountId && apiToken) {
    const payload = {
      sub: videoId,
      kid: accountId,
      exp: Math.floor(expiresAt.getTime() / 1000),
      downloadable: false,
      accessRules: [
        {
          type: 'ip.geoip.country',
          action: 'allow',
          country: ['IN', 'US', 'GB', 'SG', 'AE', 'VN'],
        },
      ],
    };
    const token = crypto
      .createHmac('sha256', apiToken)
      .update(JSON.stringify(payload))
      .digest('base64url');

    return {
      playbackUrl: `https://customer-${accountId}.cloudflarestream.com/${token}/manifest/video.m3u8`,
      token,
      expiresAt,
    };
  }

  // Adapter fallback: Secure temporary signed token for protected private player
  const tokenPayload = `${videoId}:${userId}:${expiresAt.getTime()}`;
  const token = crypto
    .createHmac('sha256', streamSecret())
    .update(tokenPayload)
    .digest('hex');

  return {
    playbackUrl: `/api/stream/${videoId}?token=${token}&expires=${expiresAt.getTime()}`,
    token,
    expiresAt,
  };
}

export function verifyStreamToken(videoId: string, userId: string, token: string, expires: number): boolean {
  if (Date.now() > expires) return false;
  if (!token) return false;
  const expectedPayload = `${videoId}:${userId}:${expires}`;
  const expectedToken = crypto
    .createHmac('sha256', streamSecret())
    .update(expectedPayload)
    .digest('hex');
  return timingSafeEqualHex(token, expectedToken);
}
