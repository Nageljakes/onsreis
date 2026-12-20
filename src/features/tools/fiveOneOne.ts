import type { Contraction } from '../../types';

/** 5-1-1 thresholds (with a little tolerance for tapping start/stop late). */
export const MAX_INTERVAL_MS = 5.5 * 60_000;
export const MIN_DURATION_MS = 55_000;
export const PATTERN_SPAN_MS = 60 * 60_000;
/** A pattern older than this (since the last contraction ended) is no longer "current". */
export const STALE_AFTER_MS = 30 * 60_000;

export interface ContractionWithStats {
  c: Contraction;
  /** Seconds from start to end. */
  durationSec: number;
  /** Seconds from previous contraction's start to this one's start (null for the first). */
  intervalSec: number | null;
}

/** Annotate contractions (any order) with duration & start-to-start frequency, returned oldest first. */
export function withStats(list: Contraction[]): ContractionWithStats[] {
  const asc = [...list].sort((a, b) => a.start - b.start);
  return asc.map((c, i) => ({
    c,
    durationSec: Math.max(0, (c.end - c.start) / 1000),
    intervalSec: i ? (c.start - asc[i - 1].start) / 1000 : null,
  }));
}

export interface FiveOneOne {
  reached: boolean;
  /** Minutes spanned (first start → last start) by the current qualifying run. */
  spanMin: number;
  /** Contractions in the current qualifying run. */
  count: number;
}

/**
 * Detect the 5-1-1 pattern in the most recent continuous run of contractions:
 * walking back from the latest, every contraction lasts ≥ ~1 min and every
 * start-to-start interval is ≤ ~5 min, and the run spans ≥ 60 minutes.
 */
export function detectFiveOneOne(list: Contraction[], now = Date.now()): FiveOneOne {
  const none: FiveOneOne = { reached: false, spanMin: 0, count: 0 };
  const asc = [...list].sort((a, b) => a.start - b.start);
  const n = asc.length;
  if (!n) return none;
  const last = asc[n - 1];
  if (now - last.end > STALE_AFTER_MS) return none;
  if (last.end - last.start < MIN_DURATION_MS) return none;

  let j = n - 1;
  while (j > 0) {
    const prev = asc[j - 1];
    const interval = asc[j].start - prev.start;
    if (interval > MAX_INTERVAL_MS || prev.end - prev.start < MIN_DURATION_MS) break;
    j--;
  }
  const span = last.start - asc[j].start;
  return { reached: span >= PATTERN_SPAN_MS, spanMin: Math.floor(span / 60_000), count: n - j };
}
