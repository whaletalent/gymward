// Port of app/src/components/ui/AccentCard.tsx (plus the plain surface card used across screens).
import type { CSSProperties, ReactNode } from "react";

export type CardProps = {
  /** Background; defaults to the surface colour. Accent cards pass a token, e.g. "var(--yellow)". */
  color?: string;
  /** Foreground colour for the content (the app pairs `ink` with `color`). */
  ink?: string;
  radius?: number;
  /** Optional image anchored bottom-right (60 % wide), as in AccentCard. */
  image?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function Card({
  color,
  ink,
  radius,
  image,
  className,
  style,
  children,
}: CardProps) {
  return (
    <div
      className={["demo-card", className].filter(Boolean).join(" ")}
      style={{
        ...(color ? { background: color } : null),
        ...(ink ? { color: ink } : null),
        ...(radius != null ? { borderRadius: radius } : null),
        ...style,
      }}
    >
      {image ? (
        <img
          className="demo-card__image"
          src={image}
          alt=""
          draggable={false}
        />
      ) : null}
      {children}
    </div>
  );
}
