'use client';

import { useOptimistic, useTransition } from 'react';
import { useRouter } from 'next/navigation';

const STATUSES = ['NEW', 'CONTACTED', 'CONVERTED', 'CLOSED'] as const;

/**
 * React 19 `useOptimistic` + `useTransition` instead of a blanket
 * `router.refresh()`: the select updates instantly, the transition stays
 * non-blocking, and the server list re-syncs after the write. On failure the
 * optimistic value rolls back automatically.
 */
export default function EnquiryRowStatusChanger({
  enquiryId,
  initialStatus,
  initialNotes,
}: {
  enquiryId: string;
  initialStatus: string;
  initialNotes: string;
}) {
  const router = useRouter();
  const [optimisticStatus, setOptimisticStatus] = useOptimistic(initialStatus);
  const [isPending, startTransition] = useTransition();

  const handleUpdate = (newStatus: string) => {
    startTransition(async () => {
      setOptimisticStatus(newStatus);
      try {
        const res = await fetch(`/api/admin/enquiries/${enquiryId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus, internalNotes: initialNotes }),
        });
        if (!res.ok) throw new Error(String(res.status));
        router.refresh(); // sync server truth inside the transition
      } catch {
        alert('Failed to update status');
      }
    });
  };

  return (
    <div className="flex items-center space-x-2">
      <select
        value={optimisticStatus}
        onChange={(e) => handleUpdate(e.target.value)}
        disabled={isPending}
        aria-label="Enquiry status"
        className="border border-sage-dark/60 bg-ivory px-2.5 py-2 text-xs font-semibold text-charcoal transition-opacity focus:border-forest focus:outline-none disabled:opacity-60"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            Status: {s}
          </option>
        ))}
      </select>
      {isPending && <span className="text-xs text-olive-dark" aria-live="polite">Saving…</span>}
    </div>
  );
}
