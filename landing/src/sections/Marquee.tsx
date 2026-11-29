// The green marquee band from landing v1 (decorative; pauses on hover, stops under reduced motion).
const WORDS = [
  "Séries",
  "Reps",
  "Recordes",
  "XP",
  "Níveis",
  "Ranking",
  "Conquistas",
];

function Row() {
  return (
    <span>
      {WORDS.map((w) => (
        <span key={w} style={{ display: "contents" }}>
          {w} <span>✦</span>
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  );
}
