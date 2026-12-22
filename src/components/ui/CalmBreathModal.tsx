import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { BloomieMascot } from '../art/ClayArt';
import { useSettings } from '../../state/SettingsContext';
import type { L10n } from '../../types';
import { markGardenTask } from '../../features/tools/garden/useGarden';

const COPY = {
  title: { en: 'Calm breath', af: 'Rustige asem' },
  subtitle: { en: '4s in · 2s hold · 6s out', af: '4s in · 2s hou · 6s uit' },
  inhale: { en: 'Breathe in…', af: 'Asem in…' },
  hold: { en: 'Hold gently…', af: 'Hou sagkens…' },
  exhale: { en: 'Breathe out…', af: 'Asem uit…' },
  soundOn: { en: 'Ocean sound on', af: 'Seegeluid aan' },
  soundOff: { en: 'Ocean sound off', af: 'Seegeluid af' },
  close: { en: 'Close', af: 'Maak toe' },
} satisfies Record<string, L10n>;

type Phase = 'inhale' | 'hold' | 'exhale';

/**
 * Glassmorphic breathing & calm overlay modal with concentric glowing rings,
 * calm 3D Bloomie mascot, 4-2-6 breath cycle, and optional muted-by-default
 * filtered pink-noise ocean wave sound.
 */
export function CalmBreathModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { L } = useSettings();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [phase, setPhase] = useState<Phase>('inhale');
  const [sound, setSound] = useState(false);

  // Audio refs — only instantiated when user explicitly unmutes inside the modal.
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  const stopAudio = () => {
    const a = audioRef.current;
    if (a) {
      audioRef.current = null;
      a.ctx.close().catch(() => undefined);
    }
    setSound(false);
  };

  const toggleSound = () => {
    if (sound) {
      stopAudio();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      // Soft pink noise approximation
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      const gain = ctx.createGain();
      gain.gain.value = 0.25;

      // Gentle slow ocean swell modulation
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.09;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain).connect(filter.frequency);
      lfo.start();

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start();
      void ctx.resume();
      audioRef.current = { ctx, gain };
      setSound(true);
    } catch {
      setSound(false);
    }
  };

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (!open) stopAudio();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const cycleMs = 12_000;
    const started = Date.now();
    const tick = () => {
      const t = (Date.now() - started) % cycleMs;
      if (t < 4000) setPhase('inhale');
      else if (t < 6000) setPhase('hold');
      else setPhase('exhale');
    };
    tick();
    const idTimer = window.setInterval(tick, 250);
    // One full breath cycle counts as the garden's "calm breeze" task.
    const breeze = window.setTimeout(() => markGardenTask('breeze'), cycleMs);
    return () => {
      window.clearInterval(idTimer);
      window.clearTimeout(breeze);
      stopAudio();
    };
  }, [open]);

  const onPointerDown = (e: PointerEvent<HTMLDialogElement>) => {
    const d = dialogRef.current;
    if (!d || e.target !== d) return;
    onClose();
  };

  const scale = phase === 'inhale' ? 1.12 : phase === 'hold' ? 1.12 : 0.9;
  const dur = phase === 'inhale' ? '4000ms' : phase === 'hold' ? '400ms' : '6000ms';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      onClose={() => {
        stopAudio();
        onClose();
      }}
      onPointerDown={onPointerDown}
      className="calm-dialog"
    >
      <div className="relative flex flex-col items-center rounded-[32px] border border-white/20 bg-white/12 px-6 py-8 text-center text-white shadow-[0_24px_60px_rgb(0_0_0/0.45)] backdrop-blur-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={L(COPY.close)}
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-white/20 bg-white/12 text-white transition hover:bg-white/22 active:scale-95"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <p className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold tracking-wider text-white/90 uppercase">
          {L(COPY.subtitle)}
        </p>
        <h2 id={`${id}-title`} className="mt-2.5 text-2xl font-extrabold tracking-[-0.02em]">
          {L(COPY.title)}
        </h2>

        {/* Concentric glowing circular rings + calm Bloomie mascot */}
        <div className="relative my-7 grid size-56 place-items-center">
          <span
            aria-hidden="true"
            className="ring-pulse absolute inset-0 rounded-full border border-[#ff9ebb]/40 bg-[#ff4d79]/14 shadow-[0_0_48px_rgb(255_77_121/0.35)]"
            style={{
              ['--ring-dur' as string]: '6s',
              transform: `scale(${scale})`,
              transition: `transform ${dur} ease-in-out`,
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-5 rounded-full border border-white/25 bg-white/10 shadow-[inset_0_0_28px_rgb(255_158_187/0.35)]"
            style={{
              transform: `scale(${scale * 0.98})`,
              transition: `transform ${dur} ease-in-out`,
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-11 rounded-full bg-gradient-to-br from-[#ff9ebb]/45 via-[#ff4d79]/30 to-[#22c55e]/20 backdrop-blur-md"
            style={{
              transform: `scale(${scale * 0.94})`,
              transition: `transform ${dur} ease-in-out`,
            }}
          />
          <BloomieMascot
            variant="calm"
            className="relative z-10 w-28 drop-shadow-[0_14px_24px_rgb(0_0_0/0.3)]"
          />
        </div>

        <p aria-live="polite" className="min-h-8 text-xl font-extrabold tracking-[-0.01em] text-white">
          {L(COPY[phase])}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={sound}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 text-sm font-bold text-white transition hover:bg-white/25 active:scale-95"
          >
            {sound ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
            {L(sound ? COPY.soundOn : COPY.soundOff)}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn-clay inline-flex min-h-11 items-center rounded-full px-6 text-sm font-bold"
          >
            {L(COPY.close)}
          </button>
        </div>
      </div>
    </dialog>
  );
}
