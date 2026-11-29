import { NextRequest, NextResponse } from 'next/server';
import { processNotificationQueue, queueSubscriptionExpiryReminders } from '@/lib/notification-queue';

/**
 * Scheduled worker entry point.
 *
 * Protected by `CRON_SECRET` (Vercel Cron sends it as `Authorization: Bearer …`,
 * other schedulers can send `x-cron-secret: …`). Without it this route was an
 * open endpoint that let anyone trigger bulk email dispatch.
 */
function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.CRON_SECRET;
  if (!expected) return false;

  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ') && authHeader.slice(7) === expected) return true;
  if (req.headers.get('x-cron-secret') === expected) return true;
  // Vercel Cron also signs with this header on some plans
  if (req.headers.get('x-vercel-cron') && authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7) === expected;
  }
  return false;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Both steps are independent — run them concurrently instead of serially.
    const [queueResult, remindersQueued] = await Promise.all([
      processNotificationQueue(50),
      queueSubscriptionExpiryReminders(),
    ]);

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      queue: queueResult,
      remindersQueued,
    });
  } catch (err: any) {
    console.error('Cron notification processing error:', err);
    return NextResponse.json({ error: err.message || 'Cron execution failed' }, { status: 500 });
  }
}
