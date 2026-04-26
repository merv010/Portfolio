type Props = {
  label: string;   // small label above, e.g. "02 — About"
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ label, title, subtitle }: Props) {
  return (
    <div className="mb-12">
      <span
        className="text-xs font-sans tracking-widest uppercase"
        style={{ color: "var(--accent-warm)" }}
      >
        {label}
      </span>
      <h2
        className="text-3xl sm:text-4xl font-semibold mt-2 mb-3"
        style={{ color: "var(--ink)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-base max-w-xl" style={{ color: "var(--ink-muted)" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
