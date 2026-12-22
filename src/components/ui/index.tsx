import { useEffect, useId, useRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { ClayIcon } from '../art/ClayArt';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
export { cx };

/* ---------------- Card (Soft Bento 28px) ---------------- */

export function Card({
  children,
  className,
  as: Tag = 'section',
  tone = 'white',
}: {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'article';
  tone?: 'white' | 'blush';
}) {
  return <Tag className={cx(tone === 'blush' ? 'card-blush' : 'card linen', 'p-5 sm:p-6', className)}>{children}</Tag>;
}

export function CardTitle({ icon, children, action }: { icon?: ReactNode; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3.5 flex items-center gap-2.5">
      {icon && (
        <span className="grid size-9 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold [&>svg]:size-[18px]">
          {icon}
        </span>
      )}
      <h2 className="min-w-0 flex-1 text-[1.125rem] font-extrabold tracking-[-0.02em]">{children}</h2>
      {action}
    </div>
  );
}

/* ---------------- Buttons (Full Pill 9999px) ---------------- */

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'sage';

const BTN: Record<BtnVariant, string> = {
  primary: 'btn-clay',
  secondary: 'bg-card text-ink border border-line shadow-[var(--shadow-pill)] hover:bg-card-2',
  ghost: 'text-ink hover:bg-card-2',
  danger: 'bg-danger-soft text-danger border border-danger/20 hover:brightness-95',
  sage: 'btn-emerald',
};

export function Button({
  variant = 'primary',
  className,
  children,
  block,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; block?: boolean }) {
  return (
    <button
      type="button"
      {...rest}
      className={cx(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold transition duration-150 select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 [&>svg]:size-5 [&>svg]:shrink-0',
        BTN[variant],
        block && 'w-full',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function IconButton({ label, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...rest}
      className={cx('grid size-11 shrink-0 place-items-center rounded-full text-ink transition hover:bg-card-2 active:scale-95 sm:size-12 [&>svg]:size-[21px]', className)}
    >
      {children}
    </button>
  );
}

/* ---------------- Segmented control (Pill Toggle) ---------------- */

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode }[];
  label: string;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx('flex gap-1 rounded-full border border-line bg-card-2 p-1 shadow-[inset_0_1px_2px_rgb(255_77_121/0.06)]', className)}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cx(
              'min-h-10 flex-1 rounded-full px-3.5 text-sm font-bold transition active:scale-[0.97]',
              active ? 'btn-clay text-white' : 'text-muted hover:text-ink',
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- Chip (Floating Pill) ---------------- */

export function Chip({ active, onClick, children, className }: { active?: boolean; onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        'inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[0.8125rem] font-bold transition active:scale-[0.97] [&>svg]:size-4',
        active ? 'btn-clay border-transparent text-white' : 'border-line bg-card text-ink shadow-[var(--shadow-pill)] hover:bg-gold-soft/60',
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ---------------- Badge (Status Pill) ---------------- */

export function Badge({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'sage' | 'muted' | 'danger' }) {
  const tones = {
    gold: 'bg-gold-soft text-gold',
    sage: 'pill-safe',
    muted: 'bg-card-2 text-muted',
    danger: 'bg-danger-soft text-danger',
  };
  return <span className={cx('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold', tones[tone])}>{children}</span>;
}

/* ---------------- Empty state ---------------- */

export function EmptyState({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
      <ClayIcon name="blossom" className="size-16" />
      <p className="max-w-xs text-muted">{children}</p>
      {action}
    </div>
  );
}

/* ---------------- Sheet (native modal <dialog>) ---------------- */

export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Light-dismiss on backdrop tap (Safari has no closedby="any" yet).
  const onPointerDown = (e: PointerEvent<HTMLDialogElement>) => {
    const d = ref.current;
    if (!d || e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      onPointerDown={onPointerDown}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none rounded-t-[32px] border border-line bg-canvas p-0 shadow-lift sm:m-auto sm:max-w-lg sm:rounded-[32px]"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1.5 w-11 rounded-full bg-line" />
        </div>
        <header className="flex items-center gap-2 border-b border-line px-5 pt-2.5 pb-3 sm:pt-4">
          <h2 id={`${id}-title`} className="min-w-0 flex-1 text-xl font-extrabold tracking-[-0.02em]">
            {title}
          </h2>
          <IconButton label="Close" onClick={onClose} className="bg-card-2">
            <X />
          </IconButton>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>
        {footer && <footer className="flex gap-2 border-t border-line px-5 pt-3 pb-[max(0.875rem,var(--safe-bottom))]">{footer}</footer>}
      </div>
    </dialog>
  );
}

/* ---------------- Section heading ---------------- */

export function PageHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="relative mb-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 -right-2 size-24 rounded-full bg-gold-soft/75 blur-2xl"
      />
      <div className="relative">
        {eyebrow && (
          <p className="eyebrow mb-1 inline-flex items-center rounded-full bg-card px-3 py-1 shadow-[var(--shadow-pill)] border border-line">
            {eyebrow}
          </p>
        )}
        <h1 className="text-[1.85rem] font-extrabold tracking-[-0.03em] text-ink">{title}</h1>
        {children}
      </div>
    </div>
  );
}
