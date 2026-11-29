// Port of app/src/components/ui/Chip.tsx.
export type ChipProps = {
  label: string;
  selected?: boolean;
  tone?: "neutral" | "blue";
  /** Fill when selected (default: text colour). */
  accent?: string;
  size?: "sm" | "md";
  /** Simulated tap: press scale 0.97. */
  pressed?: boolean;
};

export function Chip({
  label,
  selected,
  tone = "neutral",
  accent,
  size = "sm",
  pressed,
}: ChipProps) {
  const cls = [
    "demo-chip",
    `demo-chip--${size}`,
    tone === "blue" ? "demo-chip--blue" : null,
    selected ? "is-selected" : null,
    pressed ? "is-pressed" : null,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span
      className={cls}
      style={
        accent && selected
          ? { background: accent, borderColor: accent }
          : undefined
      }
    >
      {/* Invisible bold copy reserves the width so toggling weight doesn't push neighbours (sm only). */}
      {size === "sm" ? (
        <span className="demo-chip__reserve">{label}</span>
      ) : null}
      <span className="demo-chip__label">{label}</span>
    </span>
  );
}
