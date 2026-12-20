import { useEffect, useId, useRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { SunflowerMark } from '../art/GrowingSunflower';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
export { cx };

/* ---------------- Card ---------------- */

export function Card({ children, className, as: Tag = 'section' }: { children: ReactNode; className?: string; as?: 'section' | 'div' | 'article' }) {
  return <Tag className={cx('card linen p-4 sm:p-5', className)}>{children}</Tag>;
}

export function CardTitle({ icon, children, action }: { icon?: ReactNode; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {icon && <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold [&>svg]:size-[18px]">{icon}</span>}
      <h2 className="min-w-0 flex-1 text-lg font-semibold">{children}</h2>
      {action}
    </div>
  );
}

/* ---------------- Buttons ---------------- */

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'sage';

const BTN: Record<BtnVariant, string> = {
  primary: 'bg-gold-bright text-on-gold shadow-[0_6px_18px_-8px_rgb(229_160_13/0.8)] hover:brightness-105 active:brightness-95',
  secondary: 'bg-card-2 text-ink border border-line hover:bg-gold-soft',
  ghost: 'text-ink hover:bg-card-2',
  danger: 'bg-danger-soft text-danger hover:brightness-95',
  sage: 'bg-sage text-white hover:brightness-110',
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
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 font-bold transition duration-150 select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 [&>svg]:size-5 [&>svg]:shrink-0',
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
      className={cx('grid size-12 shrink-0 place-items-center rounded-2xl text-ink transition hover:bg-card-2 active:scale-95 [&>svg]:size-[22px]', className)}
    >
      {children}
    </button>
  );
}

/* ---------------- Segmented control ---------------- */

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
    <div role="radiogroup" aria-label={label} className={cx('flex gap-1 rounded-2xl border border-line bg-card-2 p-1', className)}>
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
              'min-h-11 flex-1 rounded-xl px-3 text-sm font-bold transition',
              active ? 'bg-canvas text-ink shadow-soft' : 'text-muted hover:text-ink',
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- Chip ---------------- */

export function Chip({ active, onClick, children, className }: { active?: boolean; onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition active:scale-[0.97] [&>svg]:size-4',
        active ? 'border-gold bg-gold-bright text-on-gold' : 'border-line bg-card text-ink hover:bg-gold-soft',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Badge({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'sage' | 'muted' | 'danger' }) {
  const tones = {
    gold: 'bg-gold-soft text-ink',
    sage: 'bg-sage-soft text-sage',
    muted: 'bg-card-2 text-muted',
    danger: 'bg-danger-soft text-danger',
  };
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold', tones[tone])}>{children}</span>;
}

/* ---------------- Empty state ---------------- */

export function EmptyState({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
      <SunflowerMark className="size-16 opacity-80" />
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
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none rounded-t-3xl border border-line bg-canvas p-0 shadow-lift sm:m-auto sm:max-w-lg sm:rounded-3xl"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-center gap-2 border-b border-line px-4 pt-3 pb-2">
          <h1 id={`${id}-title`} className="min-w-0 flex-1 text-xl font-semibold">
            {title}
          </h1>
          <IconButton label="Close" onClick={onClose}>
            <X />
          </IconButton>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">{children}</div>
        {footer && <footer className="flex gap-2 border-t border-line px-4 pt-3 pb-[max(0.75rem,var(--safe-bottom))]">{footer}</footer>}
      </div>
    </dialog>
  );
}

/* ---------------- Section heading ---------------- */

export function PageHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="relative mb-4 overflow-hidden">
      <SunflowerMark className="pointer-events-none absolute -top-6 -right-6 size-28 opacity-[0.09]" />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="text-[1.75rem] font-semibold">{title}</h1>
      {children}
    </div>
  );
}
