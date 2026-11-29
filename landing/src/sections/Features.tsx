import { Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CountUp from "../components/bits/CountUp";
import { LazyDemo, PhonePlaceholder } from "../components/LazyDemo";
import { Reveal } from "../components/Reveal";
import { useReducedMotionPref } from "../lib/motion";
import { useI18n } from "../i18n/I18n";
import { FEATURES, type Feature } from "./features";

const WIDE = "(min-width: 960px)";

function useMedia(query: string): boolean {
  const [match, setMatch] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatch(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return match;
}

function FeatureText({ f, index }: { f: Feature; index: number }) {
  const { t } = useI18n();
  const copy = t.walkthrough.items[f.id];
  return (
    <>
      <span className="feature__index">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="feature__title">{copy.title}</h3>
      <p className="feature__body">{copy.body}</p>
      {f.id === "biblioteca" ? (
        <p className="feature__stat">
          <CountUp
            to={870}
            suffix="+"
            duration={1.2}
            className="feature__stat-num"
          />
          <span className="feature__stat-label">{t.walkthrough.statLabel}</span>
        </p>
      ) : null}
    </>
  );
}

/** ≥ 960 px: texts scroll past a sticky phone; the feature crossing the viewport centre drives the demo. */
function Pinned() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const items = useRef<(HTMLElement | null)[]>([]);
  const section = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = items.current.indexOf(e.target as HTMLElement);
          if (i >= 0) setActive(i);
        }
      },
      // A 1 px band at the viewport's vertical centre.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Warm every demo chunk once the section is near, so swaps never show a placeholder.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          FEATURES.forEach((f) => void f.load());
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Mount the pinned phone only once the section is on screen, so its first entrance is seen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = FEATURES[active];
  const Demo = current.Demo;

  return (
    <div ref={section} className="features__pinned">
      <ol className="features__texts">
        {FEATURES.map((f, i) => (
          <li
            key={f.id}
            ref={(el) => {
              items.current[i] = el;
            }}
            className="feature feature--tall"
            data-active={i === active}
          >
            <FeatureText f={f} index={i} />
          </li>
        ))}
      </ol>
      <div className="features__stage">
        <div className="features__sticky">
          <div className="phone-box">
            {shown ? null : (
              <div className="features__layer">
                <PhonePlaceholder />
              </div>
            )}
            <AnimatePresence initial={false}>
              {shown ? (
                <motion.div
                  key={current.id}
                  className="features__layer"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: reduced ? 0 : 0.18,
                      ease: "easeOut",
                    },
                  }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <Suspense fallback={<PhonePlaceholder />}>
                    <Demo />
                  </Suspense>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/** < 960 px: one text + its own lazily mounted phone per feature. */
function Stacked() {
  return (
    <ol className="features__stack">
      {FEATURES.map((f, i) => (
        <li key={f.id} className="feature feature--stacked">
          <Reveal>
            <FeatureText f={f} index={i} />
          </Reveal>
          <LazyDemo load={f.load} />
        </li>
      ))}
    </ol>
  );
}

export function Features() {
  const wide = useMedia(WIDE);
  const { t } = useI18n();
  return (
    <section id="funcionalidades" className="section features">
      <div className="wrap">
        <Reveal className="section__head">
          <span className="eyebrow">{t.walkthrough.eyebrow}</span>
          <h2 className="section__title">{t.walkthrough.title}</h2>
        </Reveal>
        {wide ? <Pinned /> : <Stacked />}
      </div>
    </section>
  );
}
