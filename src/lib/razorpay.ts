import crypto from 'crypto';
import Razorpay from 'razorpay';
import { requireSecret } from '@/env';
import { isMockPayments, isMockSignature } from '@/lib/payment-mode';

let cachedKeyId: string | null = null;
let cachedKeySecret: string | null = null;
let client: Razorpay | null = null;

function keyId(): string {
  if (cachedKeyId === null) cachedKeyId = requireSecret('RAZORPAY_KEY_ID', 'creating Razorpay orders');
  return cachedKeyId;
}

function keySecret(): string {
  if (cachedKeySecret === null) {
    cachedKeySecret = requireSecret('RAZORPAY_KEY_SECRET', 'verifying Razorpay payment signatures');
  }
  return cachedKeySecret;
}

function razorpayClient(): Razorpay {
  if (!client) {
    client = new Razorpay({ key_id: keyId(), key_secret: keySecret() });
  }
  return client;
}

/** Read once per call so a runtime env change is picked up in tests. */
function webhookSecret(): string {
  return requireSecret('RAZORPAY_WEBHOOK_SECRET', 'verifying Razorpay webhook payloads');
}

export function isLiveKey(): boolean {
  return keyId().startsWith('rzp_live_');
}

export interface CreateOrderParams {
  amountInINR: number; // e.g. 500 for ₹500
  receipt: string;
  notes?: Record<string, string>;
}

export async function createRazorpayOrder({ amountInINR, receipt, notes }: CreateOrderParams) {
  // Amount in paise (1 INR = 100 paise)
  const amountInPaise = Math.round(amountInINR * 100);
  const mock = isMockPayments();

  if (mock) {
    return {
      orderId: `order_mock_${receipt}_${Date.now()}`,
      amount: amountInPaise,
      currency: 'INR',
      keyId: keyId(),
      isTestMode: true,
      mock: true,
    };
  }

  try {
    const order = await razorpayClient().orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt,
      notes: notes || {},
    });
    return {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: keyId(),
      isTestMode: !isLiveKey(),
      mock: false,
    };
  } catch (error: any) {
    // Production must never silently fabricate an order — that would let the
    // client "confirm" a payment that never happened.
    if (!isMockPayments()) {
      console.error('[Razorpay] order creation failed:', error?.message || error);
      throw new Error('Unable to start the payment. Please try again in a moment.');
    }
    console.warn('[Razorpay API Warning]:', error?.message || error);
    return {
      orderId: `order_${receipt}_${Date.now()}`,
      amount: amountInPaise,
      currency: 'INR',
      keyId: keyId(),
      isTestMode: true,
      mock: true,
    };
  }
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  if (!signature || !paymentId || !orderId) return false;

  // Simulated payments are only permitted outside production.
  if (isMockSignature(signature)) {
    return isMockPayments();
  }

  const secret = keySecret();
  if (!secret) return false;

  const generatedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const bufExpected = Buffer.from(generatedSignature);
  const bufActual = Buffer.from(signature);

  if (bufExpected.length !== bufActual.length) return false;

  return crypto.timingSafeEqual(bufExpected, bufActual);
}

export function verifyWebhookSignature(body: string, webhookSignature: string): boolean {
  if (!webhookSignature) return false;

  const secret = webhookSecret();
  if (!secret) return false;

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex');

  const bufExpected = Buffer.from(expectedSignature);
  const bufActual = Buffer.from(webhookSignature);

  if (bufExpected.length !== bufActual.length) return false;

  return crypto.timingSafeEqual(bufExpected, bufActual);
}
