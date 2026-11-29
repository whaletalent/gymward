// Friend avatar with initials (demo stand-in for profile photos).
export type AvatarProps = { initials: string; color?: string; size?: number };

export function Avatar({
  initials,
  color = "var(--sage)",
  size = 44,
}: AvatarProps) {
  return (
    <span
      className="demo-avatar"
      style={{
        width: size,
        height: size,
        background: color,
        fontSize: Math.round(size * 0.36),
      }}
    >
      {initials}
    </span>
  );
}
