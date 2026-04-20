import clsx from 'clsx';

export function Button({
  children,
  variant = 'primary',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
}) {
  return (
    <button
      className={clsx(
        variant === 'primary' && 'btn-primary',
        variant === 'ghost' && 'btn-ghost',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({
  children,
  variant = 'default',
  className,
}: {
  children: React.ReactNode;
  variant?: 'default' | 'kraft' | 'blush';
  className?: string;
}) {
  return (
    <div
      className={clsx(
        'card',
        variant === 'kraft' && 'card-kraft',
        variant === 'blush' && 'card-blush',
        className
      )}
    >
      {children}
    </div>
  );
}

export function Chip({
  children,
  active = false,
  onKraftBg = false,
  onClick,
  className,
}: {
  children: React.ReactNode;
  active?: boolean;
  onKraftBg?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'chip',
        active && 'chip-on',
        onKraftBg && !active && 'bg-white/55 border-transparent',
        className
      )}
    >
      {children}
    </button>
  );
}

export function Label({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={clsx('label', className)}>{children}</div>;
}

export function Display({
  children,
  size = 'base',
  className,
}: {
  children: React.ReactNode;
  size?: 'sm' | 'base' | 'lg' | 'xl';
  className?: string;
}) {
  const sizeMap = {
    sm: 'text-3xl',
    base: 'text-4xl',
    lg: 'text-5xl',
    xl: 'text-6xl',
  };
  return (
    <div className={clsx('display', sizeMap[size], className)}>{children}</div>
  );
}

export function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex gap-1 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={clsx(
            'h-[5px] rounded-full',
            i < current - 1 && 'w-[5px] bg-ink',
            i === current - 1 && 'w-[18px] bg-terra rounded-sm',
            i >= current && 'w-[5px] bg-rule'
          )}
        />
      ))}
    </div>
  );
}

export function Tape({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        'inline-block bg-kraft/70 px-[10px] py-[3px] -rotate-1 text-xs font-semibold uppercase tracking-widest text-kraft-dark shadow-sm',
        className
      )}
    >
      {children}
    </span>
  );
}

export function Sticker({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        'w-[38px] h-[38px] rounded-full bg-blush font-serif italic text-2xl font-medium text-white flex items-center justify-center rotate-1 shadow-md',
        className
      )}
    >
      {children}
    </div>
  );
}

export function ModeTabs({
  modes,
  active,
  onChange,
}: {
  modes: Array<{ key: string; label: string }>;
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="flex gap-1.5">
      {modes.map((mode) => (
        <button
          key={mode.key}
          onClick={() => onChange(mode.key)}
          className={clsx(
            'mode-tab',
            active === mode.key && 'mode-tab-active'
          )}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}

export function Hints({
  hints,
}: {
  hints: Array<{ lvl: string; text: string }>;
}) {
  return (
    <div className="flex flex-col gap-2">
      {hints.map((hint, i) => (
        <div key={i} className="text-base leading-1.5 text-ink-2">
          <b className="font-semibold text-ink">{hint.lvl}</b> — {hint.text}
        </div>
      ))}
    </div>
  );
}

export function FollowUp({
  num,
  question,
}: {
  num: string;
  question: string;
}) {
  return (
    <div className="px-[14px] py-[12px] border-l-2 border-blush bg-blush/8 rounded-r-[10px]">
      <div className="font-serif italic text-base text-terra mb-0.75">
        follow-up · {num}
      </div>
      <p className="text-lg leading-1.4 text-ink">{question}</p>
    </div>
  );
}

export function SessionNote({
  ts,
  text,
  tag,
}: {
  ts: string;
  text: string;
  tag: string;
}) {
  const tagColors = {
    win: 'bg-accent-soft text-terra',
    reteach: 'bg-accent-soft text-terra',
    story: 'bg-accent-soft text-terra',
    observation: 'bg-accent-soft text-terra',
  };

  return (
    <div className="flex gap-[10px] py-[10px] border-b border-rule text-base items-start last:border-b-0">
      <span className="text-ink-3 w-[38px] flex-shrink-0 font-medium tabular-nums">{ts}</span>
      <div className="flex-1 leading-1.35">
        {text}
        <div className="mt-1">
          <span className={clsx('inline-block px-1.5 py-0.5 text-xs font-semibold uppercase tracking-widest rounded text-terra bg-accent-soft', tagColors[tag as keyof typeof tagColors])}>
            {tag}
          </span>
        </div>
      </div>
    </div>
  );
}
