interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      {kicker && (
        <p className="font-[var(--font-mono)] text-xs font-medium tracking-[0.14em] text-sky-400">
          {kicker}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-400 sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
