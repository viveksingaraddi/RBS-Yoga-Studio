import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    pool: 'forks',
    poolOptions: {
      forks: {
        singleFork: true,
      },
    },
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    // Vitest does not load `.env`, so secrets that production code reads via
    // `requireSecret()` would be absent and the payment/webhook suites would
    // silently exercise the "unconfigured" path instead of the real one.
    env: {
      NODE_ENV: 'test',
      JWT_SECRET: 'test-secret-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      CRON_SECRET: 'test-cron-secret',
      RAZORPAY_KEY_ID: 'rzp_test_dummykey',
      RAZORPAY_WEBHOOK_SECRET: 'testwebhooksecret0000000000000000',
      NEXT_PUBLIC_APP_URL: 'http://localhost:3000',
      // Never take the Cloudflare Stream branch in tests — .env has real
      // keys which would hide videoId from the signed playback URL.
      CLOUDFLARE_STREAM_ACCOUNT_ID: '',
      CLOUDFLARE_STREAM_API_TOKEN: '',
    },
  },
});
