import { motion } from "motion/react";
import { HomeDemo } from "../demos/screens/HomeDemo";
import { EASE_OUT, useReducedMotionPref } from "../lib/motion";

export function Hero() {
  const reduced = useReducedMotionPref();
  return (
    <section id="topo" className="hero">
      <div className="wrap hero__grid">
        {/* Text is static so it paints (and reads) immediately; only the phone animates in. */}
        <div className="hero__copy">
          <span className="eyebrow eyebrow--chip">
            <span className="eyebrow__dot" aria-hidden="true" />
            App de treino · em breve
          </span>
          <h1 className="hero__title">
            Cada série
            <br />
            vale <span className="hero__xp">XP.</span>
          </h1>
          <p className="hero__lead">Monte seus treinos, registre cada série e suba de nível com os amigos.</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#lista">
              Entrar na lista
            </a>
            <a className="btn btn--ghost" href="#como">
              Como funciona
            </a>
          </div>
        </div>
        <motion.div
          className="hero__phone"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.15 }}
        >
          <HomeDemo />
        </motion.div>
      </div>
    </section>
  );
}
