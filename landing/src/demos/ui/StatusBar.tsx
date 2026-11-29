// Android-style status bar drawn over the top of the screen (the app's screens pad 56 px for it).
export type StatusBarProps = { time?: string; color?: string };

export function StatusBar({
  time = "9:41",
  color = "var(--text)",
}: StatusBarProps) {
  return (
    <div className="demo-statusbar" style={{ color }}>
      <span className="demo-statusbar__time">{time}</span>
      <span className="demo-statusbar__icons">
        {/* signal */}
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M15 2v12H3z" fill="currentColor" />
        </svg>
        {/* wifi */}
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 13.5 1 5.6a10.5 10.5 0 0 1 14 0z" fill="currentColor" />
        </svg>
        {/* battery */}
        <svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
          <rect
            x="3"
            y="0.5"
            width="4"
            height="2"
            rx="0.5"
            fill="currentColor"
          />
          <rect
            x="0.5"
            y="2"
            width="9"
            height="13.5"
            rx="1.5"
            fill="currentColor"
          />
        </svg>
      </span>
    </div>
  );
}
