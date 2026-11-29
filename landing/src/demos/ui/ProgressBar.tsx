// Port of app/src/components/ui/ProgressBar.tsx. The fill slides in with translateX (transform only);
// the transition lives in demo.css and is dropped under reduced motion.
export type ProgressBarProps = {
  /** 0..1 */
  progress: number;
  trackColor?: string;
  fillColor?: string;
  height?: number;
};

const clamp = (n: number) =>
  Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;

export function ProgressBar({
  progress,
  trackColor = "var(--elevated)",
  fillColor = "var(--green)",
  height = 10,
}: ProgressBarProps) {
  const p = clamp(progress);
  return (
    <div
      className="demo-progress"
      style={{ height, borderRadius: height / 2, background: trackColor }}
    >
      <div
        className="demo-progress__fill"
        style={{
          background: fillColor,
          borderRadius: height / 2,
          transform: `translateX(${(p - 1) * 100}%)`,
        }}
      />
    </div>
  );
}
