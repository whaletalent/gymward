// Social: v1's blue ranking band (headline, copy, Global/Amigos podium) beside the v2 Social demo phone
// (friends ranked by total XP, then the friend-request push). The phone is aria-hidden; the copy is its text.
import { useState, type CSSProperties } from "react";
import { LazyDemo } from "../components/LazyDemo";

const loadSocial = () =>
  import("../demos/screens/SocialDemo").then((m) => ({
    default: m.SocialDemo,
  }));

type Pod = {
  rank: number;
  name: string;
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
      name: "Você",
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

const SCOPES = ["Global", "Amigos"];

export function Ranking() {
  const [scope, setScope] = useState(0);
  return (
    <section id="social" className="ranking">
      <div className="grain" aria-hidden="true" />
      <div className="wrap ranking__grid">
        <div className="ranking__copy">
          <div className="ranking__head" data-reveal>
            <span className="eyebrow eyebrow--ink">Social</span>
            <h2 className="v1-h2">
              Treinar junto
              <br />
              rende mais.
            </h2>
            <p className="ranking__lead">
              Adicione amigos pelo @username e veja quem está na frente pelo XP
              total, no ranking global ou só entre a sua turma. Quando alguém te
              adiciona, o pedido chega como notificação no celular.
            </p>
          </div>

          <div
            className="ranking__board"
            data-reveal
            style={{ "--d": "80ms" } as CSSProperties}
          >
            <div className="seg" role="group" aria-label="Escopo do ranking">
              <span
                className="seg-thumb"
                aria-hidden="true"
                style={{
                  transform: scope === 0 ? "translateX(0)" : "translateX(100%)",
                }}
              />
              {SCOPES.map((s, i) => (
                <button
                  key={s}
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
                  <span>{p.name}</span>
                  <small style={{ color: p.ink }}>Lv {p.level}</small>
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
