// "Recursos" tiles ported from landing v1 (#recursos): A/B/C workouts, rest ring, records, calories.
import { asset } from "../lib/asset";
import { useEffect, useState, type CSSProperties } from "react";
import { useI18n } from "../i18n/I18n";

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

// Same order as features.workouts in the dictionary (label + tag).
const WORKOUTS = [
  { img: asset("/img/treino-a.webp"), bg: "var(--blue)" },
  { img: asset("/img/treino-b.webp"), bg: "var(--yellow)" },
  { img: asset("/img/treino-c.webp"), bg: "var(--coral)" },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Recursos() {
  const { t, num } = useI18n();
  const c = t.features;
  return (
    <section id="recursos" className="recursos">
      <div className="wrap recursos__inner">
        <div className="recursos__head" data-reveal>
          <h2 className="v1-h2">
            {c.titleLead} <span>{c.titleTail}</span>
          </h2>
          <span className="eyebrow eyebrow--mute">{c.eyebrow}</span>
        </div>

        <div className="tiles">
          <article className="tile tile--abc" data-reveal>
            <div className="tile--abc__copy">
              <h3>{c.abcTitle}</h3>
              <p>{c.abcBody}</p>
            </div>
            <div className="tile--abc__imgs">
              {WORKOUTS.map((w, i) => (
                <div key={w.img} className="tile-ph">
                  <div
                    className="tile-img"
                    role="img"
                    aria-label={c.workouts[i].label}
                    style={{ backgroundImage: `url(${w.img})` }}
                  />
                  <span className="tile-tag" style={{ background: w.bg }}>
                    {c.workouts[i].tag}
                  </span>
                </div>
              ))}
            </div>
          </article>
          <article className="tile tile--rest" data-reveal style={d(60)}>
            <RestRing />
            <div className="tile__texts">
              <h3>{c.restTitle}</h3>
              <p>{c.restBody}</p>
            </div>
          </article>
          <article
            className="tile tile--stat tile--pr"
            data-reveal
            style={d(110)}
          >
            <span className="tile__big">
              {num(62.5)}
              <small> kg</small>
            </span>
            <div className="tile__texts">
              <h3>{c.prTitle}</h3>
              <p>{c.prBody}</p>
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
              <h3>{c.kcalTitle}</h3>
              <p>{c.kcalBody}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
