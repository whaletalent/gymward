// Social: v1's blue ranking band (headline, copy, Global/Amigos podium) beside the v2 Social demo phone
// (friends ranked by total XP, then the friend-request push). The phone is aria-hidden; the copy is its text.
import { useState, type CSSProperties } from "react";
import { LazyDemo } from "../components/LazyDemo";
import { useI18n } from "../i18n/I18n";

const loadSocial = () =>
  import("../demos/screens/SocialDemo").then((m) => ({
    default: m.SocialDemo,
  }));

type Pod = {
  rank: number;
  /** null = the visitor ("You" / "Você"). */
  name: string | null;
  level: number;
  bg: string;
  ink: string;
  h: number;
  size: number;
};

// [Global, Amigos]. "Amigos" matches the SocialDemo phone beside it (data.ts: Bia Lv 7, you Lv 6, Caio Lv 6).
const PODS: Pod[][] = [
  [
    {
      rank: 2,
      name: "Marina",
      level: 12,
      bg: "var(--text)",
      ink: "var(--check-off)",
      h: 130,
      size: 28,
    },
    {
      rank: 1,
      name: "Diego",
      level: 14,
      bg: "var(--yellow)",
      ink: "var(--ink-yellow)",
      h: 170,
      size: 34,
    },
    {
      rank: 3,
      name: "Camila",
      level: 11,
      bg: "var(--coral)",
      ink: "var(--ink-coral)",
      h: 110,
      size: 24,
    },
  ],
  [
    {
      rank: 2,
      name: null,
      level: 6,
      bg: "var(--green)",
      ink: "#1E4A2E",
      h: 130,
      size: 28,
    },
    {
      rank: 1,
      name: "Bia",
      level: 7,
      bg: "var(--yellow)",
      ink: "var(--ink-yellow)",
      h: 170,
      size: 34,
    },
    {
      rank: 3,
      name: "Caio",
      level: 6,
      bg: "var(--coral)",
      ink: "var(--ink-coral)",
      h: 110,
      size: 24,
    },
  ],
];

export function Ranking() {
  const [scope, setScope] = useState(0);
  const { t, num } = useI18n();
  const c = t.ranking;
  return (
    <section id="social" className="ranking">
      <div className="grain" aria-hidden="true" />
      <div className="wrap ranking__grid">
        <div className="ranking__copy">
          <div className="ranking__head" data-reveal>
            <span className="eyebrow eyebrow--ink">{c.eyebrow}</span>
            <h2 className="v1-h2">
              {c.titleLine1}
              <br />
              {c.titleLine2}
            </h2>
            <p className="ranking__lead">{c.lead}</p>
          </div>

          <div
            className="ranking__board"
            data-reveal
            style={{ "--d": "80ms" } as CSSProperties}
          >
            <div className="seg" role="group" aria-label={c.scopeLabel}>
              <span
                className="seg-thumb"
                aria-hidden="true"
                style={{
                  transform: scope === 0 ? "translateX(0)" : "translateX(100%)",
                }}
              />
              {c.scopes.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  className="press"
                  aria-pressed={scope === i}
                  onClick={() => setScope(i)}
                >
                  {s}
                </button>
              ))}
            </div>
            {/* keyed so the blurred swap plays on every scope change */}
            <div className="podium swap" key={scope}>
              {PODS[scope].map((p) => (
                <div
                  key={p.rank}
                  className="pod"
                  style={{ background: p.bg, height: p.h }}
                >
                  <b style={{ fontSize: p.size }}>#{p.rank}</b>
                  <span>{p.name ?? c.you}</span>
                  <small style={{ color: p.ink }}>{c.lv(num(p.level))}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="ranking__phone"
          data-reveal
          style={{ "--d": "120ms" } as CSSProperties}
        >
          <LazyDemo load={loadSocial} />
        </div>
      </div>
    </section>
  );
}
