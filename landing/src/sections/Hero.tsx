// Hero ported from landing v1 — "Faça sua primeira rep".
// Hold the button → the card and button fill (linear, deliberate). Release early → snap back (fast ease-out).
// Complete → one choreographed reward: button pop + "+10 XP" (0 ms), grid pulse from the button (0 ms),
// level bar (60 ms), "XP." letters (80 ms+). Title letters gain weight near the cursor and the dot grid
// ripples under it — fine pointers only, off under reduced motion.
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const HOLD_MS = 1200;
const LEVEL_MAX = 561;

function media(query: string): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(query).matches
  );
}
const prefersReduced = () => media("(prefers-reduced-motion: reduce)");
const finePointer = () => media("(hover: hover) and (pointer: fine)");

/** Letters as inline-block spans; words stay unbroken. Screen readers read the h1's aria-label. */
// The athlete is picked in index.html before first paint (html[data-athlete]).
const ATHLETES: Record<string, string> = {
  "curl-m": "Atleta fazendo rosca direta com halter",
  "squat-f": "Atleta fazendo agachamento com halter",
  "curl-f": "Atleta fazendo rosca direta com halter",
};

function athleteLabel(): string {
  const key =
    typeof document === "undefined"
      ? ""
      : (document.documentElement.dataset.athlete ?? "");
  return ATHLETES[key] ?? ATHLETES["curl-m"];
}

function Split({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? " " : null}
          <span className="word">
            {[...word].map((c, ci) => (
              <span className="ch" key={ci}>
                {c}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}

function XpFloat({
  reduced,
  onDone,
}: {
  reduced: boolean;
  onDone: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(onDone);
  done.current = onDone;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wrap = el.parentElement;
    if (wrap) el.style.bottom = `${wrap.offsetHeight - 6}px`;
    if (typeof el.animate !== "function") {
      done.current();
      return;
    }
    const frames = reduced
      ? [
          { opacity: 0, transform: "translateX(-50%)" },
          { opacity: 1, offset: 0.3 },
          { opacity: 0, transform: "translateX(-50%)" },
        ]
      : [
          { opacity: 0, transform: "translate(-50%, 8px) scale(0.9)" },
          {
            opacity: 1,
            transform: "translate(-50%, -28px) scale(1)",
            offset: 0.35,
          },
          { opacity: 0, transform: "translate(-50%, -84px) scale(1)" },
        ];
    const anim = el.animate(frames, {
      duration: 950,
      easing: EASE_OUT,
      fill: "forwards",
    });
    anim.finished.then(() => done.current()).catch(() => {});
    return () => anim.cancel();
  }, [reduced]);
  return (
    <span ref={ref} className="xp-float" aria-hidden="true">
      +10 XP
    </span>
  );
}

const HoldIcon = () => (
  <span className="hero-hold-icon" aria-hidden="true">
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11" />
    </svg>
  </span>
);

type Phase = "idle" | "holding" | "straining" | "repped";
type GridApi = { pulse: (clientX: number, clientY: number) => void };

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const grid = useRef<GridApi | null>(null);

  const [reduced] = useState(prefersReduced);
  const [fine] = useState(finePointer);

  const [phase, setPhase] = useState<Phase>("idle");
  const [reps, setReps] = useState(0);
  const [level, setLevel] = useState(6);
  const [xp, setXp] = useState(317);
  const [shownXp, setShownXp] = useState(317);
  const [floats, setFloats] = useState<number[]>([]);
  const [record, setRecord] = useState<{ text: string; key: number } | null>(
    null,
  );
  const [live, setLive] = useState("");

  const holding = useRef(false);
  const xpRef = useRef(317);
  const levelRef = useRef(6);
  const shownRef = useRef(317);
  const timers = useRef<number[]>([]);
  const holdTimer = useRef(0);
  const strainTimer = useRef(0);
  const reppedTimer = useRef(0);
  const xpRaf = useRef(0);
  const floatId = useRef(0);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  // Clear every timer and frame on unmount.
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      clearTimeout(holdTimer.current);
      clearTimeout(strainTimer.current);
      clearTimeout(reppedTimer.current);
      cancelAnimationFrame(xpRaf.current);
    },
    [],
  );

  /* ---------- dot grid ("chão de academia") + variable-weight title ---------- */
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    const title = titleRef.current;
    if (!hero || !canvas || !title) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GAP = 26,
      R_CURSOR = 170,
      BAND = 80,
      SPEED = 0.95; // px, px, px, px/ms
    let dots: number[] = [],
      W = 0,
      H = 0;
    let pointer = { x: -9999, y: -9999, cx: -9999, cy: -9999, inside: false };
    const pulses: { x: number; y: number; t0: number }[] = [];
    let raf = 0,
      visible = true;

    const letters = [...title.querySelectorAll<HTMLElement>(".ch")];
    const titleLive = fine && !reduced;
    const BASE_W = 620,
      MAX_W = 800,
      R_TITLE = 240;
    const weights = letters.map(() => BASE_W);
    if (titleLive) title.classList.add("title-live");

    function drawGrid(now: number) {
      ctx!.clearRect(0, 0, W, H);
      for (let i = pulses.length - 1; i >= 0; i--)
        if ((now - pulses[i].t0) * SPEED > Math.hypot(W, H))
          pulses.splice(i, 1);
      const useCursor = fine && !reduced && pointer.inside;
      for (let i = 0; i < dots.length; i += 2) {
        const x = dots[i],
          y = dots[i + 1];
        let glow = 0,
          dx = 0,
          dy = 0;
        if (useCursor) {
          const ddx = x - pointer.x,
            ddy = y - pointer.y,
            d = Math.hypot(ddx, ddy);
          if (d < R_CURSOR) {
            const k = (1 - d / R_CURSOR) ** 2;
            glow = k * 0.55;
            const push = (k * 9) / (d || 1);
            dx += ddx * push;
            dy += ddy * push;
          }
        }
        for (const p of pulses) {
          const ddx = x - p.x,
            ddy = y - p.y,
            d = Math.hypot(ddx, ddy);
          const k = Math.max(0, 1 - Math.abs(d - (now - p.t0) * SPEED) / BAND);
          if (k > 0) {
            const fade = Math.max(0, 1 - d / 900);
            glow = Math.max(glow, k * fade);
            const push = (k * fade * 8) / (d || 1);
            dx += ddx * push;
            dy += ddy * push;
          }
        }
        if (glow > 0.02) {
          ctx!.fillStyle = `rgba(125,244,163,${Math.min(0.9, 0.12 + glow)})`;
          const s = 2 + glow * 2.2;
          ctx!.fillRect(x + dx - s / 2, y + dy - s / 2, s, s);
        } else {
          ctx!.fillStyle = "rgba(244,246,244,0.07)";
          ctx!.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    }

    function layoutGrid() {
      const r = hero!.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (W % GAP) / 2,
        oy = (H % GAP) / 2;
      for (let y = oy; y <= H; y += GAP)
        for (let x = ox; x <= W; x += GAP) dots.push(x, y);
      drawGrid(performance.now());
    }

    function stepTitle() {
      let moving = false;
      // read all rects first, then write — one layout per frame
      const rects = letters.map((l) => l.getBoundingClientRect());
      letters.forEach((_, i) => {
        let target = BASE_W;
        if (pointer.inside) {
          const r = rects[i];
          const d = Math.hypot(
            r.left + r.width / 2 - pointer.cx,
            r.top + r.height / 2 - pointer.cy,
          );
          target =
            BASE_W + (MAX_W - BASE_W) * Math.max(0, 1 - d / R_TITLE) ** 1.6;
        }
        const next = weights[i] + (target - weights[i]) * 0.16; // spring-ish smoothing toward target
        if (Math.abs(next - weights[i]) > 0.3) moving = true;
        weights[i] = next;
      });
      letters.forEach((l, i) => {
        l.style.fontWeight = String(Math.round(weights[i]));
      });
      return moving;
    }

    // Frame loop: runs only while something moves.
    function frame(now: number) {
      let active = pulses.length > 0 || (pointer.inside && fine && !reduced);
      if (visible) drawGrid(now);
      if (titleLive) active = stepTitle() || active;
      raf = active && visible ? requestAnimationFrame(frame) : 0;
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer = {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        cx: e.clientX,
        cy: e.clientY,
        inside: true,
      };
      wake();
    };
    const onLeave = () => {
      pointer.inside = false;
      wake();
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(hero);
    const ro = new ResizeObserver(layoutGrid);
    ro.observe(hero);

    grid.current = {
      pulse(clientX, clientY) {
        if (reduced) return;
        const c = canvas.getBoundingClientRect();
        pulses.push({
          x: clientX - c.left,
          y: clientY - c.top,
          t0: performance.now(),
        });
        wake();
      },
    };

    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      grid.current = null;
      title.classList.remove("title-live");
      letters.forEach((l) => (l.style.fontWeight = ""));
    };
  }, [fine, reduced]);

  /* ---------- hold to rep ---------- */
  function addXp(n: number) {
    const from = shownRef.current;
    let next = xpRef.current + n;
    if (next >= LEVEL_MAX) {
      next -= LEVEL_MAX;
      levelRef.current += 1;
      setLevel(levelRef.current);
    }
    xpRef.current = next;
    setXp(next);
    cancelAnimationFrame(xpRaf.current);
    const to = next;
    if (reduced || to < from) {
      shownRef.current = to;
      setShownXp(to);
      return;
    }
    const t0 = performance.now();
    const run = (now: number) => {
      const k = Math.min(1, (now - t0) / 600),
        e = 1 - (1 - k) ** 3;
      shownRef.current = Math.round(from + (to - from) * e);
      setShownXp(shownRef.current);
      if (k < 1) xpRaf.current = requestAnimationFrame(run);
    };
    xpRaf.current = requestAnimationFrame(run);
  }

  function jump(el: HTMLElement) {
    if (typeof el.animate !== "function") return;
    el.animate(
      [
        { transform: "translateY(0)" },
        {
          transform: "translateY(-16%)",
          offset: 0.4,
          easing: "cubic-bezier(0.77, 0, 0.175, 1)",
        },
        { transform: "translateY(0)" },
      ],
      { duration: 460, easing: EASE_OUT },
    );
  }

  function completeRep() {
    holding.current = false;
    clearTimeout(strainTimer.current);
    clearTimeout(reppedTimer.current);
    const n = reps + 1;
    setReps(n);
    setPhase("repped");
    reppedTimer.current = window.setTimeout(
      () => setPhase((p) => (p === "repped" ? "idle" : p)),
      600,
    );

    // 0 ms — "+10 XP" floats out of the button
    setFloats((f) => [...f, ++floatId.current]);
    // 0 ms — grid pulse from the button
    const b = btnRef.current?.getBoundingClientRect();
    if (b) grid.current?.pulse(b.left + b.width / 2, b.top + b.height / 2);
    // 60 ms — level bar + counter
    later(() => addXp(10), 60);
    // 80 ms+ — "XP." letters jump, shrinking gaps (wave, not metronome)
    if (!reduced) {
      const xpLetters = [
        ...(titleRef.current?.querySelectorAll<HTMLElement>(
          "[data-xp-word] .ch",
        ) ?? []),
      ];
      [80, 125, 160].forEach(
        (delay, i) => xpLetters[i] && later(() => jump(xpLetters[i]), delay),
      );
    }
    if (n === 3 || n === 5 || n === 10)
      setRecord({ text: `${n} reps seguidas`, key: n });
    const total = (xpRef.current + 10) % LEVEL_MAX;
    setLive(`Rep ${n} concluída. Mais 10 XP, total ${total} de ${LEVEL_MAX}.`);
  }

  function startHold() {
    if (holding.current) return;
    holding.current = true;
    clearTimeout(reppedTimer.current);
    setPhase("holding");
    if (!reduced)
      strainTimer.current = window.setTimeout(
        () => setPhase("straining"),
        HOLD_MS * 0.65,
      );
    holdTimer.current = window.setTimeout(completeRep, HOLD_MS);
  }

  function cancelHold() {
    if (!holding.current) return;
    holding.current = false;
    clearTimeout(holdTimer.current);
    clearTimeout(strainTimer.current);
    setPhase("idle");
  }

  const stageClass =
    "stage-in hero-stage" +
    (phase === "holding"
      ? " is-holding"
      : phase === "straining"
        ? " is-holding is-straining"
        : phase === "repped"
          ? " is-repped"
          : "");

  const holdLabel =
    reps === 0 ? "Segure para fazer 1 rep" : "Segure para mais 1 rep";
  const hint =
    reps === 0
      ? "Segure o botão até completar a rep"
      : reps === 1
        ? "Boa! Primeira rep feita."
        : `${reps} reps feitas`;
  const label = (
    <span className="hero-hold-label">
      <HoldIcon />
      <span>{holdLabel}</span>
    </span>
  );

  return (
    <section id="topo" className="hero" ref={heroRef}>
      <canvas className="hero-grid" aria-hidden="true" ref={canvasRef} />
      <div aria-hidden="true" className="hero-glow hero-glow--lav" />
      <div aria-hidden="true" className="hero-glow hero-glow--mint" />
      <div className="grain" aria-hidden="true" />

      <div className="wrap hero-layout">
        <div className="hero-copy">
          <span className="fade hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            App de treino para academia
          </span>
          <h1
            className="hero-title"
            aria-label="Cada série vale XP."
            ref={titleRef}
          >
            <span className="line" aria-hidden="true">
              <span>
                <Split text="Cada série" />
              </span>
            </span>
            <span className="line" aria-hidden="true">
              <span style={{ animationDelay: "110ms" }}>
                <span>
                  <Split text="vale" />
                </span>{" "}
                <span data-xp-word className="hero-xp">
                  <Split text="XP." />
                </span>
              </span>
            </span>
          </h1>
          <p className="enter hero-lead" style={{ animationDelay: "120ms" }}>
            Monte seus treinos A, B e C, registre cada série e suba de nível com
            os amigos. O Gymward transforma a rotina da academia num jogo que dá
            vontade de jogar todo dia.
          </p>
          <div className="enter hero-ctas" style={{ animationDelay: "180ms" }}>
            <a className="press btn-primary" href="#lista">
              Entrar na lista{" "}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="press btn-ghost" href="#como">
              Ver como funciona
            </a>
          </div>
        </div>

        <div
          className={stageClass}
          style={
            {
              animationDelay: "150ms",
              "--hold": `${HOLD_MS}ms`,
            } as CSSProperties
          }
        >
          <div className="hero-card">
            <div className="hero-card-fill" aria-hidden="true" />
            <div className="hero-card-mark" aria-hidden="true">
              LV
              <br />
              {String(level).padStart(2, "0")}
            </div>
          </div>
          <div data-parallax="0.6" className="hero-athlete-wrap">
            <div
              className="hero-athlete"
              role="img"
              aria-label={athleteLabel()}
            >
              <span className="rep-frame rep-frame--1" />
              <span className="rep-frame rep-frame--2" />
              <span className="rep-frame rep-frame--3" />
            </div>
          </div>

          <div data-parallax="-1.1" className="hero-float hero-float--record">
            {record ? (
              <div className="hero-record" role="status" key={record.key}>
                <span className="hero-record-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0E0F0E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />
                  </svg>
                </span>
                <span className="hero-record-texts">
                  <b>Novo recorde!</b>
                  <span>{record.text}</span>
                </span>
              </div>
            ) : null}
          </div>
          <div data-parallax="-0.9" className="hero-float hero-float--level">
            <div
              className="bob fade hero-level"
              style={{ animationDelay: "2.6s, 740ms" }}
            >
              <span className="hero-level-row">
                <span>Level {level}</span>
                <span>
                  {shownXp} / {LEVEL_MAX}
                </span>
              </span>
              <span className="hero-level-track">
                <span
                  className="hero-level-fill"
                  style={{
                    transform: `scaleX(${(xp / LEVEL_MAX).toFixed(3)})`,
                  }}
                />
              </span>
            </div>
          </div>

          <div className="hero-hold-wrap">
            <button
              ref={btnRef}
              type="button"
              className="hero-hold"
              aria-describedby="hold-hint"
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  /* synthetic or already-released pointer: the hold still works without capture */
                }
                startHold();
              }}
              onPointerUp={cancelHold}
              onPointerCancel={cancelHold}
              onLostPointerCapture={cancelHold}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                  e.preventDefault();
                  startHold();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === " " || e.key === "Enter") cancelHold();
              }}
              onBlur={cancelHold}
              onClick={(e) => e.preventDefault()}
            >
              {/* the mint fill carries its own dark copy of the label, revealed by clip-path */}
              <span className="hero-hold-fill" aria-hidden="true">
                {label}
              </span>
              {label}
            </button>
            <span id="hold-hint" className="hero-hold-hint">
              {hint}
            </span>
            {floats.map((id) => (
              <XpFloat
                key={id}
                reduced={reduced}
                onDone={() => setFloats((f) => f.filter((x) => x !== id))}
              />
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {live}
      </span>
    </section>
  );
}
