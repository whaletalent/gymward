// The green marquee band from landing v1 (decorative; pauses on hover, stops under reduced motion).
import { useI18n } from "../i18n/I18n";

function Row({ words }: { words: readonly string[] }) {
  return (
    <span>
      {words.map((w) => (
        <span key={w} style={{ display: "contents" }}>
          {w} <span>✦</span>
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  const { t } = useI18n();
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Row words={t.marquee} />
        <Row words={t.marquee} />
      </div>
    </div>
  );
}
