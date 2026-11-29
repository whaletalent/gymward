// "Como funciona" ported from landing v1 (#como): three steps plus a hands-on set demo.
// The demo is a marketing illustration of "each set is worth XP" (10 XP per set, +100 when the
// workout is done — the app's finish_workout_session rule); the app itself adds XP up at the end.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useI18n } from "../i18n/I18n";

const LEVEL_MAX = 561;
const SETS = [
  { weight: 60, reps: 12 },
  { weight: 62.5, reps: 12 },
  { weight: 60, reps: 12 },
  { weight: 60, reps: 12 },
];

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
  const { t, num } = useI18n();
  const c = t.how;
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
          <b>
            {t.hero.level} {num(6)}
          </b>
          <span>
            <span>{num(shownXp)}</span> / {num(LEVEL_MAX)} XP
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
            <b>{c.exercise}</b>
            <small>{c.target(num(60))}</small>
          </span>
          <span className="setdemo__per">{c.perSet}</span>
        </div>
        {SETS.map((set, i) => (
          <div
            key={i}
            className={`set-row${done[i] ? " is-done" : ""}${i === current ? " is-current" : ""}`}
          >
            <b>{c.setLabel(num(i + 1))}</b>
            <span className="set-row__val">
              {c.setValue(num(set.weight), num(set.reps))}
            </span>
            <button
              ref={i === 0 ? firstBtn : undefined}
              type="button"
              className="press set-btn"
              aria-pressed={done[i]}
              aria-label={c.toggleSet(done[i], num(i + 1))}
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
              <b>{c.doneTitle}</b>
              <small>{c.doneBonus}</small>
            </span>
            <button
              type="button"
              className="press"
              onClick={() => {
                focusFirst.current = true;
                setDone([false, false, false, false]);
              }}
            >
              {c.again}
            </button>
          </div>
        ) : (
          <div className="todo-card">{c.todo}</div>
        )}
      </div>
    </div>
  );
}

// Entrance stagger per step (copy lives in the dictionary: how.steps).
const STEP_DELAYS = [80, 140, 190];

export function HowItWorks() {
  const { t } = useI18n();
  const c = t.how;
  return (
    <section id="como" className="como">
      <div className="wrap como__grid">
        <div className="como__copy">
          <div className="como__head" data-reveal>
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="v1-h2">
              {c.titleLine1}
              <br />
              {c.titleLine2}
            </h2>
            <p className="como__lead">{c.lead}</p>
          </div>
          <ol className="steps">
            {c.steps.map((s, i) => (
              <li
                key={i}
                className="step"
                data-reveal
                style={{ "--d": `${STEP_DELAYS[i]}ms` } as CSSProperties}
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
