import { Reveal } from "../components/Reveal";

const STEPS = [
  { title: "Monte seu treino", body: "Divida a semana em A, B e C com os exercícios que você já faz." },
  { title: "Marque cada série", body: "Peso e repetições anotados, e o descanso começa sozinho." },
  { title: "Suba de nível", body: "No fim do treino, suas séries viram XP, níveis e conquistas." },
];

// Non-uniform stagger: quick start, then settles.
const DELAYS = [0, 0.06, 0.1];

export function HowItWorks() {
  return (
    <section id="como" className="section how">
      <div className="wrap">
        <Reveal className="section__head">
          <span className="eyebrow">Como funciona</span>
          <h2 className="section__title">Três passos. Todo treino.</h2>
        </Reveal>
        <ol className="how__list">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} className="how__step" delay={DELAYS[i]}>
              <span className={`how__num how__num--${i + 1}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="how__title">{s.title}</h3>
              <p className="how__body">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
