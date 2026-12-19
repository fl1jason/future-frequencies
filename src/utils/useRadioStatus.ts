import { useEffect, useState } from 'react';
import { getRadioStatus, getWeeklySlot, type RadioState, type RadioStatus } from '@data/radio';

/**
 * Live radio status, recalculated every `intervalMs`. Returns null until mounted, so
 * statically built pages never show a stale on-air state.
 *
 * For demos, add ?radio=live, ?radio=scheduled or ?radio=coming-soon to any page URL.
 */
export function useRadioStatus(intervalMs = 1000): { status: RadioStatus | null; now: number } {
  const [now, setNow] = useState(() => Date.now());
  const [mounted, setMounted] = useState(false);
  const [preview, setPreview] = useState<RadioState | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('radio');
    if (param === 'live' || param === 'scheduled' || param === 'coming-soon') setPreview(param);
    setMounted(true);
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  if (!mounted) return { status: null, now };

  if (preview) {
    // Previews are anchored to page load so they stay stable while the countdown ticks.
    const anchor = previewAnchor ?? (previewAnchor = Date.now());
    if (preview === 'live') {
      return { status: { state: 'live', start: anchor - 30 * 60000, end: anchor + 90 * 60000 }, now };
    }
    if (preview === 'scheduled') {
      // The real next weekly slot (or the one after, if a show is on right now).
      let slot = getWeeklySlot(anchor);
      if (slot.state === 'live' && slot.end) slot = getWeeklySlot(slot.end);
      return { status: { ...slot, state: 'scheduled' }, now };
    }
    return { status: { state: 'coming-soon', start: null, end: null }, now };
  }

  return { status: getRadioStatus(now), now };
}

let previewAnchor: number | null = null;

export function splitCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
