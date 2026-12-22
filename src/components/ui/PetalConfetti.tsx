import { createPortal } from 'react-dom';
import { useEffect, useState, type CSSProperties } from 'react';

/** Sunflower petals drifting down the screen. Respects prefers-reduced-motion (via CSS). */
export function PetalConfetti({ fire, tone = 'rose' }: { fire: number; tone?: 'rose' | 'golden' }) {
  const [bursts, setBursts] = useState<number[]>([]);

  useEffect(() => {
    if (!fire) return;
    setBursts((b) => [...b, fire]);
    const t = setTimeout(() => setBursts((b) => b.filter((x) => x !== fire)), 3600);
    return () => clearTimeout(t);
  }, [fire]);

  if (!bursts.length) return null;
  return createPortal(
    <div aria-hidden="true">
      {bursts.map((b) =>
        Array.from({ length: 26 }, (_, i) => {
          // Deterministic pseudo-random per petal so re-renders don't make petals jump.
          const rnd = (k: number) => {
            const x = Math.sin(b * 12.9898 + i * 78.233 + k * 37.719) * 43758.5453;
            return x - Math.floor(x);
          };
          return (
            <span
              key={`${b}-${i}`}
              className={tone === 'golden' ? 'petal petal-golden' : 'petal'}
              style={
                {
                  left: `${rnd(1) * 100}vw`,
                  animationDelay: `${rnd(2) * 0.6}s`,
                  '--dur': `${2.2 + rnd(3) * 1.4}s`,
                  '--drift': `${(rnd(4) - 0.5) * 120}px`,
                  '--spin': `${(rnd(5) - 0.5) * 720}deg`,
                  width: `${10 + rnd(6) * 8}px`,
                  height: `${16 + rnd(6) * 10}px`,
                } as CSSProperties
              }
            />
          );
        }),
      )}
    </div>,
    document.body,
  );
}
