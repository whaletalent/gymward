// "Como funciona" ported from landing v1 (#como): three steps plus a hands-on set demo.
// The demo is a marketing illustration of "each set is worth XP" (10 XP per set, +100 when the
// workout is done — the app's finish_workout_session rule); the app itself adds XP up at the end.
import { useEffect, useRef, useState, type CSSProperties } from "react";

const LEVEL_MAX = 561;
const SETS = ["60 kg × 12", "62.5 kg × 12", "60 kg × 12", "60 kg × 12"];

const xpFor = (done: boolean[]) => {
  const n = done.filter(Boolean).length;
  return 317 + n * 10 + (n === done.length ? 100 : 0);
};

const reducedMotion = () =>
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Check = () => (
  <svg
    className="chk"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#7DF4A3"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12l5 5 9-10" />
  </svg>
);

function SetDemo() {
  const [done, setDone] = useState([true, false, false, false]);
  const [shownXp, setShownXp] = useState(() =>
    xpFor([true, false, false, false]),
  );
  const shown = useRef(shownXp);
  const raf = useRef(0);
  const firstBtn = useRef<HTMLButtonElement>(null);
  const focusFirst = useRef(false);

  const xp = xpFor(done);
  const current = done.indexOf(false);
  const all = current === -1;

  // Tween the counter toward the new total (ease-out cubic, 600 ms, like the bar).
  useEffect(() => {
    cancelAnimationFrame(raf.current);
    const from = shown.current,
      to = xp;
    if (from === to) return;
    if (reducedMotion()) {
      shown.current = to;
      setShownXp(to);
      return;
    }
    const t0 = performance.now();
    const run = (now: number) => {
      const k = Math.min(1, (now - t0) / 600);
      shown.current = Math.round(from + (to - from) * (1 - (1 - k) ** 3));
      setShownXp(shown.current);
      if (k < 1) raf.current = requestAnimationFrame(run);
    };
    raf.current = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf.current);
  }, [xp]);

  useEffect(() => {
    if (focusFirst.current) {
      focusFirst.current = false;
      firstBtn.current?.focus({ preventScroll: true });
    }
  }, [done]);

  return (
    <div className="setdemo">
      <div className="setdemo__level">
        <div className="setdemo__level-row">
          <b>Level 6</b>
          <span>
            <span>{shownXp}</span> / {LEVEL_MAX} XP
          </span>
        </div>
        <div className="setdemo__track">
          <div
            className="xp-fill"
            style={{
              transform: `scaleX(${Math.min(1, xp / LEVEL_MAX).toFixed(3)})`,
            }}
          />
        </div>
      </div>
      <div className="setdemo__body">
        <div className="setdemo__ex">
          <span>
            <b>Supino Reto</b>
            <small>4x12 @ 60 kg · 90s</small>
          </span>
          <span className="setdemo__per">+10 XP/série</span>
        </div>
        {SETS.map((label, i) => (
          <div
            key={i}
            className={`set-row${done[i] ? " is-done" : ""}${i === current ? " is-current" : ""}`}
          >
            <b>S{i + 1}</b>
            <span className="set-row__val">{label}</span>
            <button
              ref={i === 0 ? firstBtn : undefined}
              type="button"
              className="press set-btn"
              aria-pressed={done[i]}
              aria-label={`${done[i] ? "Desfazer" : "Concluir"} série ${i + 1}`}
              onClick={() =>
                setDone((d) => d.map((v, j) => (j === i ? !v : v)))
              }
            >
              <Check />
            </button>
          </div>
        ))}
        {all ? (
          <div className="done-card" role="status">
            <span>
              <b>Treino concluído!</b>
              <small>Bônus de treino +100 XP</small>
            </span>
            <button
              type="button"
              className="press"
              onClick={() => {
                focusFirst.current = true;
                setDone([false, false, false, false]);
              }}
            >
              De novo
            </button>
          </div>
        ) : (
          <div className="todo-card">
            Conclua as 4 séries · +100 XP de bônus
          </div>
        )}
      </div>
    </div>
  );
}

const STEPS = [
  {
    title: "Monte o treino",
    body: "Divida a semana em A, B e C com séries, reps, carga e descanso.",
    d: 80,
  },
  {
    title: "Registre cada série",
    body: "O descanso é cronometrado e os recordes aparecem na hora.",
    d: 140,
  },
  {
    title: "Suba de nível",
    body: "Séries e treinos completos viram XP, níveis e conquistas.",
    d: 190,
  },
];

export function HowItWorks() {
  return (
    <section id="como" className="como">
      <div className="wrap como__grid">
        <div className="como__copy">
          <div className="como__head" data-reveal>
            <span className="eyebrow">Como funciona</span>
            <h2 className="v1-h2">
              Marque a série.
              <br />
              Ganhe XP.
            </h2>
            <p className="como__lead">
              Experimente aqui do lado: toque nos círculos para concluir as
              séries e veja o nível subir.
            </p>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="step"
                data-reveal
                style={{ "--d": `${s.d}ms` } as CSSProperties}
              >
                <span className={`step__num step__num--${i + 1}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="step__texts">
                  <b>{s.title}</b>
                  <span>{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div
          className="setdemo-wrap"
          data-reveal
          style={{ "--d": "120ms" } as CSSProperties}
        >
          <SetDemo />
        </div>
      </div>
    </section>
  );
}
