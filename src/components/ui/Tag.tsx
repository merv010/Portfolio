type Props = {
  label: string;
  variant?: "default" | "accent" | "warm";
};

const styles = {
  default: "bg-[var(--card)] text-[var(--ink-muted)]",
  accent:  "bg-[var(--accent)] text-white",
  warm:    "bg-[var(--accent-warm)] text-white",
};

export default function Tag({ label, variant = "default" }: Props) {
  return (
    <span
      className={`inline-block text-xs font-sans px-2.5 py-0.5 rounded-full ${styles[variant]}`}
    >
      {label}
    </span>
  );
}
