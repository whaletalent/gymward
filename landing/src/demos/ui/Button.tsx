// Port of app/src/components/ui/Button.tsx (display-only: demos simulate the tap with `pressed`).
import { Icon, type IconName } from "./Icon";

export type ButtonProps = {
  title: string;
  variant?: "primary" | "ghost" | "dark";
  size?: "md" | "lg";
  icon?: IconName;
  iconPosition?: "start" | "end";
  /** Label colour of the dark variant (default green). */
  accent?: string;
  disabled?: boolean;
  /** Simulated tap: press scale 0.97. */
  pressed?: boolean;
  className?: string;
};

export function Button({
  title,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "start",
  accent,
  disabled,
  pressed,
  className,
}: ButtonProps) {
  const cls = [
    "demo-btn",
    `demo-btn--${variant}`,
    `demo-btn--${size}`,
    disabled ? "is-disabled" : null,
    pressed ? "is-pressed" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const iconSize = size === "lg" ? 20 : 18;
  const style =
    variant === "dark" && accent && !disabled ? { color: accent } : undefined;
  return (
    <span className={cls} style={style}>
      {icon && iconPosition === "start" ? (
        <Icon name={icon} size={iconSize} color="currentColor" />
      ) : null}
      <span className="demo-btn__label">{title}</span>
      {icon && iconPosition === "end" ? (
        <Icon name={icon} size={iconSize} color="currentColor" />
      ) : null}
    </span>
  );
}
