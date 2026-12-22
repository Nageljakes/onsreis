import { useId } from 'react';

export type ClayIconName =
  | 'scanner'
  | 'vitals'
  | 'footprint'
  | 'timer'
  | 'calendar'
  | 'bag'
  | 'droplet'
  | 'capsule'
  | 'blossom'
  | 'shield';

/**
 * Cute squishy 3D claymorphic pink mascot ("Bloomie") with glossy eyes,
 * rosy cheeks, tiny emerald sprout, and chubby paws.
 * Use `variant="peek"` to perch it cleanly along the top edge of a card or button.
 */
export function BloomieMascot({
  variant = 'peek',
  className,
}: {
  variant?: 'peek' | 'float' | 'calm';
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const body = `bm-body-${uid}`;
  const sprout = `bm-sprout-${uid}`;
  const paw = `bm-paw-${uid}`;
  const cheek = `bm-cheek-${uid}`;
  const aura = `bm-aura-${uid}`;
  const isPeek = variant === 'peek';

  return (
    <svg
      viewBox={isPeek ? '0 0 120 82' : '0 0 120 112'}
      className={[className, variant === 'float' ? 'mascot-float' : ''].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={body} cx="34%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#FFD2E0" />
          <stop offset="38%" stopColor="#FF96B5" />
          <stop offset="82%" stopColor="#FF5987" />
          <stop offset="100%" stopColor="#E13264" />
        </radialGradient>
        <radialGradient id={paw} cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#FFE1EA" />
          <stop offset="55%" stopColor="#FF8CAE" />
          <stop offset="100%" stopColor="#E84070" />
        </radialGradient>
        <linearGradient id={sprout} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <radialGradient id={cheek} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF2E63" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#FF2E63" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={aura} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF7AA0" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FF7AA0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {!isPeek && <ellipse cx="60" cy="100" rx="34" ry="8" fill={`url(#${aura})`} />}

      {/* Tiny 3D emerald sprout */}
      <path d="M60 28 C 60 18, 59 12, 60 10" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M59 17 C 46 6, 38 11, 41 20 C 46 24, 56 22, 59 17 Z" fill={`url(#${sprout})`} />
      <path d="M61 15 C 72 4, 82 9, 79 18 C 74 22, 64 20, 61 15 Z" fill={`url(#${sprout})`} />
      <ellipse cx="49" cy="14" rx="4.5" ry="2" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-18 49 14)" />

      {/* Main squishy clay body */}
      {isPeek ? (
        <path
          d="M22 80 C 20 42, 34 22, 60 22 C 86 22, 100 42, 98 80 Z"
          fill={`url(#${body})`}
        />
      ) : (
        <rect x="20" y="22" width="80" height="74" rx="36" fill={`url(#${body})`} />
      )}

      {/* Glossy top-left specular highlight */}
      <ellipse cx="42" cy="36" rx="16" ry="7.5" fill="#FFFFFF" fillOpacity="0.46" transform="rotate(-24 42 36)" />
      <circle cx="30" cy="48" r="3" fill="#FFFFFF" fillOpacity="0.34" />

      {/* Rosy cheeks */}
      <ellipse cx="36" cy="59" rx="10" ry="6" fill={`url(#${cheek})`} />
      <ellipse cx="84" cy="59" rx="10" ry="6" fill={`url(#${cheek})`} />

      {/* Eyes: calm closed arcs or glossy open eyes with dual catchlights */}
      {variant === 'calm' ? (
        <>
          <path d="M40 52 Q 46 46 52 52" fill="none" stroke="#2D1620" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M68 52 Q 74 46 80 52" fill="none" stroke="#2D1620" strokeWidth="3.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="46" cy="51" rx="5.6" ry="6.2" fill="#2A141E" />
          <circle cx="44" cy="48.5" r="2.2" fill="#FFFFFF" />
          <circle cx="48" cy="53" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />
          <ellipse cx="74" cy="51" rx="5.6" ry="6.2" fill="#2A141E" />
          <circle cx="72" cy="48.5" r="2.2" fill="#FFFFFF" />
          <circle cx="76" cy="53" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />
        </>
      )}

      {/* Sweet smile */}
      <path
        d="M54 59 Q 60 65.5 66 59"
        fill="none"
        stroke="#2D1620"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Chubby clay paws */}
      {isPeek ? (
        <>
          <ellipse cx="35" cy="74" rx="11" ry="7.5" fill={`url(#${paw})`} />
          <ellipse cx="85" cy="74" rx="11" ry="7.5" fill={`url(#${paw})`} />
          <ellipse cx="32" cy="71" rx="4.5" ry="2" fill="#FFFFFF" fillOpacity="0.48" />
          <ellipse cx="82" cy="71" rx="4.5" ry="2" fill="#FFFFFF" fillOpacity="0.48" />
        </>
      ) : (
        <>
          <ellipse cx="38" cy="92" rx="10" ry="7" fill={`url(#${paw})`} />
          <ellipse cx="82" cy="92" rx="10" ry="7" fill={`url(#${paw})`} />
        </>
      )}
    </svg>
  );
}

/**
 * Tactile 3D claymorphic feature illustrations replacing flat 2D line icons.
 * Every gradient/filter ID is scoped per instance with `useId()`.
 */
export function ClayIcon({ name, className }: { name: ClayIconName; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const id = (k: string) => `cl-${k}-${uid}`;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <filter id={id('sh')} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#D92659" floodOpacity="0.18" />
        </filter>
        <radialGradient id={id('rose')} cx="34%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#FFB0C7" />
          <stop offset="45%" stopColor="#FF5480" />
          <stop offset="100%" stopColor="#CE2353" />
        </radialGradient>
        <radialGradient id={id('blush')} cx="32%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FFE0EA" />
          <stop offset="100%" stopColor="#F9BDD0" />
        </radialGradient>
        <radialGradient id={id('emerald')} cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="50%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </radialGradient>
        <radialGradient id={id('avoSkin')} cx="35%" cy="25%" r="78%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="58%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>
        <radialGradient id={id('avoFlesh')} cx="40%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="68%" stopColor="#BEF264" />
          <stop offset="100%" stopColor="#84CC16" />
        </radialGradient>
        <radialGradient id={id('pit')} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#C2855A" />
          <stop offset="52%" stopColor="#8B5028" />
          <stop offset="100%" stopColor="#4E2A12" />
        </radialGradient>
        <radialGradient id={id('sky')} cx="34%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </radialGradient>
        <radialGradient id={id('gold')} cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFF6BF" />
          <stop offset="55%" stopColor="#FFD166" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
      </defs>

      {name === 'scanner' && (
        <g filter={`url(#${id('sh')})`}>
          {/* 3D Avocado */}
          <path
            d="M31 9 C 43 9, 49 26, 49 38 C 49 50, 41 56, 31 56 C 21 56, 13 50, 13 38 C 13 26, 19 9, 31 9 Z"
            fill={`url(#${id('avoSkin')})`}
          />
          <path
            d="M31 13 C 40 13, 45 27, 45 38 C 45 48, 39 52, 31 52 C 23 52, 17 48, 17 38 C 17 27, 22 13, 31 13 Z"
            fill={`url(#${id('avoFlesh')})`}
          />
          <circle cx="31" cy="39" r="9.5" fill={`url(#${id('pit')})`} />
          <ellipse cx="27.5" cy="35" rx="3.4" ry="2" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-28 27.5 35)" />
          <ellipse cx="24" cy="23" rx="3.2" ry="6" fill="#FFFFFF" fillOpacity="0.32" transform="rotate(14 24 23)" />
          {/* Emerald check pill */}
          <circle cx="48" cy="46" r="11" fill="#FFFFFF" />
          <circle cx="48" cy="46" r="8.5" fill={`url(#${id('emerald')})`} />
          <path d="M44 46.2 L46.8 49 L52.2 43.2" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {name === 'vitals' && (
        <g filter={`url(#${id('sh')})`}>
          <path
            d="M32 54 C 14 42, 8 30, 8 21 C 8 13, 14 8, 22 8 C 27 8, 30 11, 32 14 C 34 11, 37 8, 42 8 C 50 8, 56 13, 56 21 C 56 30, 50 42, 32 54 Z"
            fill={`url(#${id('rose')})`}
          />
          <ellipse cx="21" cy="18" rx="6.5" ry="3.8" fill="#FFFFFF" fillOpacity="0.42" transform="rotate(-28 21 18)" />
          <path
            d="M17 31 H24 L27.5 23 L32.5 38 L36 28 L39 31 H47"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {name === 'footprint' && (
        <g filter={`url(#${id('sh')})`} transform="rotate(-8 32 32)">
          {/* Sole */}
          <path
            d="M23 30 C 20 22, 26 19, 34 21 C 41 23, 44 31, 40 40 C 37 46, 39 50, 35 55 C 31 59, 23 56, 22 49 C 21 43, 25 38, 23 30 Z"
            fill={`url(#${id('rose')})`}
          />
          <ellipse cx="30" cy="30" rx="5.5" ry="3.2" fill="#FFFFFF" fillOpacity="0.34" transform="rotate(-18 30 30)" />
          {/* 5 Chubby 3D toes */}
          <ellipse cx="19" cy="16.5" rx="4.5" ry="5.5" fill={`url(#${id('rose')})`} transform="rotate(-14 19 16.5)" />
          <ellipse cx="28" cy="12" rx="3.7" ry="4.6" fill={`url(#${id('rose')})`} transform="rotate(-6 28 12)" />
          <ellipse cx="35.8" cy="13" rx="3.3" ry="4" fill={`url(#${id('rose')})`} transform="rotate(6 35.8 13)" />
          <ellipse cx="42.5" cy="16.5" rx="2.9" ry="3.6" fill={`url(#${id('rose')})`} transform="rotate(14 42.5 16.5)" />
          <ellipse cx="47.5" cy="22" rx="2.5" ry="3.1" fill={`url(#${id('rose')})`} transform="rotate(24 47.5 22)" />
          <circle cx="17.5" cy="14.5" r="1.6" fill="#FFFFFF" fillOpacity="0.52" />
          <circle cx="26.8" cy="10.2" r="1.3" fill="#FFFFFF" fillOpacity="0.5" />
        </g>
      )}

      {name === 'timer' && (
        <g filter={`url(#${id('sh')})`}>
          <rect x="26" y="7" width="12" height="7" rx="3.5" fill={`url(#${id('rose')})`} />
          <rect x="44" y="13" width="7" height="7" rx="3.5" fill={`url(#${id('rose')})`} transform="rotate(38 47.5 16.5)" />
          <circle cx="32" cy="35" r="21" fill={`url(#${id('rose')})`} />
          <circle cx="32" cy="35" r="15.5" fill={`url(#${id('blush')})`} />
          <path d="M32 35 V25 M32 35 L40 39" fill="none" stroke="#D92659" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="35" r="2.8" fill="#D92659" />
          <ellipse cx="23" cy="22" rx="6" ry="3" fill="#FFFFFF" fillOpacity="0.5" transform="rotate(-32 23 22)" />
        </g>
      )}

      {name === 'calendar' && (
        <g filter={`url(#${id('sh')})`} transform="rotate(-4 32 32)">
          <rect x="10" y="13" width="44" height="42" rx="12" fill={`url(#${id('blush')})`} />
          <path d="M10 25 C 10 18, 15 13, 22 13 H42 C 49 13, 54 18, 54 25 V27 H10 Z" fill={`url(#${id('rose')})`} />
          <rect x="20" y="8" width="6" height="10" rx="3" fill="#FFFFFF" />
          <rect x="38" y="8" width="6" height="10" rx="3" fill="#FFFFFF" />
          <path
            d="M32 48 C 25 43, 22 39, 22 35.5 C 22 32.5, 24.5 30.5, 27.2 30.5 C 29.2 30.5, 31 31.8, 32 33.4 C 33 31.8, 34.8 30.5, 36.8 30.5 C 39.5 30.5, 42 32.5, 42 35.5 C 42 39, 39 43, 32 48 Z"
            fill={`url(#${id('rose')})`}
          />
          <ellipse cx="19" cy="18" rx="6" ry="2.2" fill="#FFFFFF" fillOpacity="0.35" />
        </g>
      )}

      {name === 'bag' && (
        <g filter={`url(#${id('sh')})`}>
          <path d="M22 23 C 22 12, 42 12, 42 23" fill="none" stroke="#E13264" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="10" y="21" width="44" height="33" rx="12" fill={`url(#${id('rose')})`} />
          <rect x="18" y="33" width="28" height="14" rx="7" fill={`url(#${id('blush')})`} />
          <ellipse cx="22" cy="26" rx="8" ry="2.6" fill="#FFFFFF" fillOpacity="0.35" />
          {/* Emerald check charm */}
          <circle cx="48" cy="46" r="10.5" fill="#FFFFFF" />
          <circle cx="48" cy="46" r="8" fill={`url(#${id('emerald')})`} />
          <path d="M44.5 46 L47 48.5 L51.8 43.3" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {name === 'droplet' && (
        <g filter={`url(#${id('sh')})`}>
          <path
            d="M32 7 C 32 7, 13 28, 13 40 C 13 50.5, 21.5 58, 32 58 C 42.5 58, 51 50.5, 51 40 C 51 28, 32 7, 32 7 Z"
            fill={`url(#${id('sky')})`}
          />
          <ellipse cx="25" cy="36" rx="4.5" ry="9" fill="#FFFFFF" fillOpacity="0.46" transform="rotate(16 25 36)" />
          <circle cx="29" cy="24" r="2.2" fill="#FFFFFF" fillOpacity="0.52" />
        </g>
      )}

      {name === 'capsule' && (
        <g filter={`url(#${id('sh')})`} transform="rotate(-38 32 32)">
          <rect x="11" y="21" width="42" height="22" rx="11" fill={`url(#${id('blush')})`} />
          <path d="M22 21 H32 V43 H22 C 15.9 43, 11 38.1, 11 32 C 11 25.9, 15.9 21, 22 21 Z" fill={`url(#${id('rose')})`} />
          <rect x="18" y="25" width="26" height="4.5" rx="2.25" fill="#FFFFFF" fillOpacity="0.48" />
        </g>
      )}

      {name === 'blossom' && (
        <g filter={`url(#${id('sh')})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="32"
              cy="17"
              rx="10"
              ry="13"
              fill={`url(#${id('rose')})`}
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          <circle cx="32" cy="32" r="10.5" fill={`url(#${id('gold')})`} />
          <ellipse cx="28.5" cy="28.5" rx="4" ry="2.4" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-25 28.5 28.5)" />
        </g>
      )}

      {name === 'shield' && (
        <g filter={`url(#${id('sh')})`}>
          <path
            d="M32 7 L51 15 V31 C 51 44, 43 52.5, 32 57 C 21 52.5, 13 44, 13 31 V15 Z"
            fill={`url(#${id('emerald')})`}
          />
          <rect x="28" y="22" width="8" height="20" rx="3" fill="#FFFFFF" />
          <rect x="22" y="28" width="20" height="8" rx="3" fill="#FFFFFF" />
          <ellipse cx="24" cy="19" rx="5" ry="2.4" fill="#FFFFFF" fillOpacity="0.38" transform="rotate(-18 24 19)" />
        </g>
      )}
    </svg>
  );
}

/** Inline 5-bar waveform cue embedded inside primary pill CTAs. */
export function WaveformBars({ active = true, className }: { active?: boolean; className?: string }) {
  const heights = [0.48, 0.92, 0.65, 1, 0.56];
  return (
    <span className={['inline-flex h-4 items-center gap-[3px]', className].filter(Boolean).join(' ')} aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={['waveform-bar w-[3px] rounded-full bg-current', active ? 'is-active' : ''].filter(Boolean).join(' ')}
          style={{
            height: `${Math.round(h * 16)}px`,
            animationDelay: `${i * 140}ms`,
          }}
        />
      ))}
    </span>
  );
}
