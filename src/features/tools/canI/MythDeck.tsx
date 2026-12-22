import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Flame, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { Button, cx } from '../../../components/ui';
import { PetalConfetti } from '../../../components/ui/PetalConfetti';
import { useSettings } from '../../../state/SettingsContext';
import { MYTHS, type Myth } from '../../../data/mythsData';
import { C } from './strings';
import { markGardenTask } from '../garden/useGarden';

const ROUND = 10;
const SEEN_KEY = 'sunbloom-myths-seen-v1';
const BEST_KEY = 'sunbloom-myths-best-v1';

const readSeen = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
};
const readBest = () => Number(localStorage.getItem(BEST_KEY)) || 0;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Draw a round, preferring cards Claudia hasn't seen yet. */
function drawRound(): Myth[] {
  const seen = new Set(readSeen());
  const unseen = shuffle(MYTHS.filter((m) => !seen.has(m.id)));
  const rest = shuffle(MYTHS.filter((m) => seen.has(m.id)));
  return [...unseen, ...rest].slice(0, ROUND);
}

export function MythDeck() {
  const { L } = useSettings();
  const [deck, setDeck] = useState<Myth[]>(drawRound);
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<'myth' | 'fact' | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(readBest);
  const [seenCount, setSeenCount] = useState(() => readSeen().length);
  const [fire, setFire] = useState(0);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const claimRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const done = idx >= deck.length;
  const card = deck[idx];

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (done) doneRef.current?.focus();
    else if (choice) resultRef.current?.focus();
    else claimRef.current?.focus();
  }, [choice, idx, done]);

  const answer = (c: 'myth' | 'fact') => {
    if (choice || !card) return;
    setChoice(c);
    markGardenTask('myth');
    const right = c === card.answer;
    if (right) {
      setScore((s) => s + 1);
      const n = streak + 1;
      setStreak(n);
      if (n > best) {
        setBest(n);
        localStorage.setItem(BEST_KEY, String(n));
      }
    } else {
      setStreak(0);
    }
    const seen = new Set(readSeen());
    seen.add(card.id);
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
    setSeenCount(seen.size);
  };

  const next = () => {
    const nextIdx = idx + 1;
    setChoice(null);
    setIdx(nextIdx);
    if (nextIdx >= deck.length && score >= 8) setFire(Date.now());
  };

  const restart = () => {
    setDeck(drawRound());
    setIdx(0);
    setChoice(null);
    setScore(0);
    setStreak(0);
  };

  const stats = (
    <div className="grid grid-cols-3 gap-2 text-center">
      <div className="rounded-2xl bg-card-2 px-2 py-2">
        <p className="text-xs font-bold text-muted">{L(C.score)}</p>
        <p className="tabular font-display text-xl font-semibold">{score}</p>
      </div>
      <div className="rounded-2xl bg-card-2 px-2 py-2">
        <p className="inline-flex items-center gap-1 text-xs font-bold text-muted">
          <Flame className="size-3.5 text-gold" aria-hidden="true" />
          {L(C.streak)}
        </p>
        <p className="tabular font-display text-xl font-semibold">{streak}</p>
      </div>
      <div className="rounded-2xl bg-card-2 px-2 py-2">
        <p className="inline-flex items-center gap-1 text-xs font-bold text-muted">
          <Trophy className="size-3.5 text-gold" aria-hidden="true" />
          {L(C.best)}
        </p>
        <p className="tabular font-display text-xl font-semibold">{best}</p>
      </div>
    </div>
  );

  if (done) {
    const msg = score >= 8 ? C.great : score >= 5 ? C.good : C.keepGoing;
    return (
      <div className="space-y-4">
        <PetalConfetti fire={fire} />
        <section className="card-blush rounded-[30px] p-6 text-center shadow-lift">
          <p className="text-5xl" aria-hidden="true">
            {score >= 8 ? '🌸' : score >= 5 ? '🌼' : '🌱'}
          </p>
          <h2 ref={doneRef} tabIndex={-1} className="mt-2 text-2xl font-extrabold outline-none">
            {L(C.roundDone)}
          </h2>
          <p className="metric-num mt-2 text-5xl">
            {score} / {deck.length}
          </p>
          <p className="mt-2 text-[0.95rem]">{L(msg)}</p>
          <p className="mt-3 text-sm font-semibold text-muted">
            {seenCount} / {MYTHS.length} {L(C.discovered)}
          </p>
          <Button onClick={restart} className="mt-5" block>
            <RotateCcw aria-hidden="true" />
            {L(C.playAgain)}
          </Button>
        </section>
        {stats}
      </div>
    );
  }

  const right = choice !== null && choice === card.answer;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-bold text-muted">
        <span className="tabular rounded-full border border-line bg-card px-3 py-1 shadow-[var(--shadow-pill)]">
          {L(C.card)} {idx + 1} {L(C.of)} {deck.length}
        </span>
        <span className="tabular">
          {seenCount} / {MYTHS.length} {L(C.discovered)}
        </span>
      </div>
      <div className="flex gap-1.5" aria-hidden="true">
        {deck.map((m, i) => (
          <span key={m.id} className={cx('h-2 flex-1 rounded-full transition-colors', i < idx ? 'bg-gold-bright' : i === idx ? 'bg-gold-bright/45' : 'bg-gold-soft')} />
        ))}
      </div>

      <section key={card.id} className="card-blush myth-card rounded-[30px] p-6 shadow-lift" aria-labelledby={`claim-${card.id}`}>
        <p className="eyebrow">{L(C.mythOrFact)}</p>
        <p
          ref={claimRef}
          id={`claim-${card.id}`}
          tabIndex={-1}
          className="mt-2 font-display text-[1.45rem] leading-snug font-extrabold tracking-[-0.02em] outline-none"
        >
          “{L(card.claim)}”
        </p>

        {choice === null ? (
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={() => answer('myth')} className="min-h-14 text-lg">
              <XCircle aria-hidden="true" />
              {L(C.mythBtn)}
            </Button>
            <Button variant="sage" onClick={() => answer('fact')} className="min-h-14 text-lg">
              <CheckCircle2 aria-hidden="true" />
              {L(C.factBtn)}
            </Button>
          </div>
        ) : (
          <div className="myth-reveal mt-5 space-y-3">
            <div className={cx('rounded-[24px] p-4', right ? 'pill-safe' : 'border border-gold/25 bg-card')}>
              <h3 ref={resultRef} tabIndex={-1} className="flex items-center gap-2 text-lg font-extrabold text-ink outline-none">
                {right ? <CheckCircle2 className="size-5 text-emerald" aria-hidden="true" /> : <XCircle className="size-5 text-gold-bright" aria-hidden="true" />}
                {L(right ? C.correct : C.notQuite)} {L(card.answer === 'myth' ? C.itsMyth : C.itsFact)}.
              </h3>
              <p className="mt-1.5 text-[0.95rem] leading-snug text-ink/90">{L(card.explain)}</p>
              <a
                href={card.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-muted underline underline-offset-2 hover:text-ink"
              >
                {L(C.source)}: {card.source.label}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
            <Button onClick={next} block>
              {idx + 1 >= deck.length ? L(C.seeScore) : L(C.next)}
            </Button>
          </div>
        )}
      </section>

      {stats}
    </div>
  );
}
