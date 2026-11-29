// "Recursos" tiles ported from landing v1 (#recursos): A/B/C workouts, rest ring, records, calories.
import { asset } from "../lib/asset";
import { useEffect, useState, type CSSProperties } from "react";

const TOTAL = 90;
const CIRC = 804;

/** Rest timer: constant motion → a linear ring. Pauses while the tab is hidden. */
function RestRing() {
  const [rest, setRest] = useState(60);
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setRest((r) => (r > 0 ? r - 1 : TOTAL));
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="tile__ring">
      <svg width="200" height="200" viewBox="0 0 290 290" aria-hidden="true">
        <circle
          cx="145"
          cy="145"
          r="128"
          fill="none"
          stroke="#242725"
          strokeWidth="22"
        />
        <circle
          className="ring"
          cx="145"
          cy="145"
          r="128"
          fill="none"
          stroke="#7DF4A3"
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={Math.round(CIRC * (1 - rest / TOTAL))}
          transform="rotate(-90 145 145)"
        />
      </svg>
      <span role="timer">{`${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, "0")}`}</span>
    </div>
  );
}

const WORKOUTS = [
  {
    img: asset("/img/treino-a.webp"),
    label: "Treino A, peito e tríceps",
    tag: "A · Peito",
    bg: "var(--blue)",
  },
  {
    img: asset("/img/treino-b.webp"),
    label: "Treino B, costas e bíceps",
    tag: "B · Costas",
    bg: "var(--yellow)",
  },
  {
    img: asset("/img/treino-c.webp"),
    label: "Treino C, pernas",
    tag: "C · Pernas",
    bg: "var(--coral)",
  },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Recursos() {
  return (
    <section id="recursos" className="recursos">
      <div className="wrap recursos__inner">
        <div className="recursos__head" data-reveal>
          <h2 className="v1-h2">
            Tudo que o seu treino precisa, <span>nada que atrapalhe.</span>
          </h2>
          <span className="eyebrow eyebrow--mute">Recursos</span>
        </div>

        <div className="tiles">
          <article className="tile tile--abc" data-reveal>
            <div className="tile--abc__copy">
              <h3>Treinos A, B e C</h3>
              <p>
                O app gira a rotação sozinho e mostra qual treino vem a seguir,
                com a estimativa de calorias.
              </p>
            </div>
            <div className="tile--abc__imgs">
              {WORKOUTS.map((w) => (
                <div key={w.tag} className="tile-ph">
                  <div
                    className="tile-img"
                    role="img"
                    aria-label={w.label}
                    style={{ backgroundImage: `url(${w.img})` }}
                  />
                  <span className="tile-tag" style={{ background: w.bg }}>
                    {w.tag}
                  </span>
                </div>
              ))}
            </div>
          </article>
          <article className="tile tile--rest" data-reveal style={d(60)}>
            <RestRing />
            <div className="tile__texts">
              <h3>Descanso no tempo certo</h3>
              <p>
                O timer começa sozinho quando você conclui a série e já mostra a
                próxima.
              </p>
            </div>
          </article>
          <article
            className="tile tile--stat tile--pr"
            data-reveal
            style={d(110)}
          >
            <span className="tile__big">
              62.5<small> kg</small>
            </span>
            <div className="tile__texts">
              <h3>Recordes na hora</h3>
              <p>Bateu a melhor marca? O app avisa no meio do descanso.</p>
            </div>
          </article>
          <article
            className="tile tile--stat tile--kcal"
            data-reveal
            style={d(150)}
          >
            <span className="tile__big">
              ≈350<small> kcal</small>
            </span>
            <div className="tile__texts">
              <h3>Calorias estimadas</h3>
              <p>
                Calculadas pelo seu peso, pelos exercícios e pelo tempo real da
                sessão. Com a avaliação física, só você vê seus dados.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
