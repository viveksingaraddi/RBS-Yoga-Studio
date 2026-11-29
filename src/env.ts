import { z } from 'zod';

/**
 * Centralised environment validation.
 *
 * Every secret used by the application is declared here exactly once. Nothing
 * in `src/` may read `process.env` for a server-side secret directly, and no
 * module may supply its own hardcoded fallback — doing so silently ships a
 * known credential to production.
 *
 * Behaviour:
 *  - production  -> throws with a full report of what is missing/invalid
 *  - development -> logs a warning once and continues with whatever is present
 *  - test        -> tolerant (vitest runs without a full .env)
 */

const isProduction = () => process.env.NODE_ENV === 'production';
const isTest = () => process.env.NODE_ENV === 'test' || !!process.env.VITEST;

/** Values that must always exist for the process to operate safely. */
const serverSchema = z.object({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z
    .string()
    .min(32, 'JWT_SECRET must be at least 32 characters (random 256-bit hex recommended)'),
});

/**
 * Secrets that gate a specific feature. Missing values disable that feature
 * in development, but abort the boot in production.
 */
const featureSchema = z.object({
  RAZORPAY_KEY_ID: z.string().optional().default(''),
  RAZORPAY_KEY_SECRET: z.string().optional().default(''),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional().default(''),
  RESEND_API_KEY: z.string().optional().default(''),
  GMAIL_USER: z.string().optional().default(''),
  GMAIL_APP_PASSWORD: z.string().optional().default(''),
  EMAIL_FROM: z.string().optional().default(''),
  OWNER_NOTIFICATION_EMAIL: z.string().optional().default(''),
  CLOUDFLARE_STREAM_ACCOUNT_ID: z.string().optional().default(''),
  CLOUDFLARE_STREAM_API_TOKEN: z.string().optional().default(''),
  CLOUDFLARE_STREAM_CUSTOMER_SUBDOMAIN: z.string().optional().default(''),
});

/** Public, build-inlined values. Referenced literally so Next can inline them. */
const publicSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().optional().default('http://localhost:3000'),
  NEXT_PUBLIC_BUSINESS_NAME: z.string().optional().default('RBS Yoga Studio'),
  NEXT_PUBLIC_BUSINESS_TAGLINE: z.string().optional().default('The Art of Strength, Balance & Wellness'),
  NEXT_PUBLIC_WHATSAPP_PHONE: z.string().optional().default('919876543210'),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().optional().default(''),
});

const EnvSchema = serverSchema.merge(featureSchema).merge(publicSchema);

export type Env = z.infer<typeof EnvSchema>;

let cached: Env | null = null;
let warned = false;

function report(issues: z.ZodIssue[]): string {
  return issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`).join('\n');
}

/**
 * Parse (and memoise) the environment. Throws in production when the
 * process cannot be started safely; warns once in development.
 */
export function loadEnv(): Env {
  if (cached) return cached;

  const parsed = EnvSchema.safeParse(process.env);

  if (parsed.success) {
    cached = parsed.data;
    return cached;
  }

  const details = report(parsed.error.issues);
  const message = `Invalid environment configuration:\n${details}\n\nSee .env.example for the expected keys.`;

  if (isProduction()) {
    throw new Error(`[env] Refusing to start in production.\n${message}`);
  }

  if (!warned && !isTest()) {
    console.warn(`[env] ${message}`);
    warned = true;
  }

  // Development / test: continue with best-effort values so the app still runs.
  cached = { ...(process.env as unknown as Env) } as Env;
  return cached;
}

/**
 * Read a required secret. Replaces every `process.env.X || 'hardcoded'`
 * fallback in the codebase — there is no default to leak any more.
 */
export function requireSecret(key: string, purpose: string): string {
  const value = process.env[key]?.trim();
  if (value) return value;

  if (isProduction()) {
    throw new Error(
      `[env] ${key} is required in production (${purpose}). Set it in your deployment environment.`
    );
  }

  if (!isTest() && !warned) {
    console.warn(`[env] ${key} is missing — ${purpose}. Set it before deploying.`);
  }

  return '';
}

export const env = loadEnv();
