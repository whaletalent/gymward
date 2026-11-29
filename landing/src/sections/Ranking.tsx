// Ranking band ported from landing v1 (#ranking): Global/Amigos podium + friends photo, followed by the
// v2 Social demo phone (ranking by total XP and the friend-request push notification).
import { useState, type CSSProperties } from "react";
import { LazyDemo } from "../components/LazyDemo";

const loadSocial = () => import("../demos/screens/SocialDemo").then((m) => ({ default: m.SocialDemo }));

type Pod = { rank: number; name: string; level: number; bg: string; ink: string; h: number; size: number };

const PODS: Pod[][] = [
  [
    { rank: 2, name: "Marina", level: 9, bg: "var(--text)", ink: "var(--check-off)", h: 130, size: 28 },
    { rank: 1, name: "Rafa", level: 11, bg: "var(--yellow)", ink: "var(--ink-yellow)", h: 170, size: 34 },
    { rank: 3, name: "Diego", level: 8, bg: "var(--coral)", ink: "var(--ink-coral)", h: 110, size: 24 },
  ],
  [
    { rank: 2, name: "Camila", level: 7, bg: "var(--text)", ink: "var(--check-off)", h: 130, size: 28 },
    { rank: 1, name: "Diego", level: 8, bg: "var(--yellow)", ink: "var(--ink-yellow)", h: 170, size: 34 },
    { rank: 3, name: "Você", level: 6, bg: "var(--green)", ink: "#1E4A2E", h: 110, size: 24 },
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
              Adicione amigos pelo @username e compare níveis no ranking global ou só entre a sua turma.
            </p>
          </div>

          <div className="ranking__board" data-reveal style={{ "--d": "80ms" } as CSSProperties}>
            <div className="seg" role="group" aria-label="Escopo do ranking">
              <span
                className="seg-thumb"
                aria-hidden="true"
                style={{ transform: scope === 0 ? "translateX(0)" : "translateX(100%)" }}
              />
              {SCOPES.map((s, i) => (
                <button key={s} type="button" className="press" aria-pressed={scope === i} onClick={() => setScope(i)}>
                  {s}
                </button>
              ))}
            </div>
            {/* keyed so the blurred swap plays on every scope change */}
            <div className="podium swap" key={scope}>
              {PODS[scope].map((p) => (
                <div key={p.rank} className="pod" style={{ background: p.bg, height: p.h }}>
                  <b style={{ fontSize: p.size }}>#{p.rank}</b>
                  <span>{p.name}</span>
                  <small style={{ color: p.ink }}>Lv {p.level}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ranking__art" style={{ "--d": "120ms" } as CSSProperties} data-reveal="clip">
          <div role="img" aria-label="Dois amigos batendo as mãos na academia" data-parallax="0.4" />
        </div>
      </div>

      <div className="wrap ranking__more">
        <div className="ranking__more-copy" data-reveal>
          <span className="eyebrow eyebrow--ink">No app</span>
          <h3>Quem está na frente, por XP total.</h3>
          <p className="ranking__lead">
            O pódio mostra você e seus amigos pelo XP acumulado. Quando alguém te adiciona, o pedido chega como
            notificação no celular.
          </p>
        </div>
        <LazyDemo load={loadSocial} />
      </div>
    </section>
  );
}
