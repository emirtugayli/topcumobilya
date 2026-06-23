interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  as?: 'h2' | 'h3';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  as = 'h2',
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <div
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-6 bg-gold" />
          {eyebrow}
        </span>
      )}
      <Tag
        className={`mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.25rem] ${
          light ? 'text-white' : 'text-ink-900'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-[15.5px] leading-relaxed ${
            light ? 'text-white/70' : 'text-ink-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
