// Exercise library: "Adicionar exercícios" (app/src/app/workout/add-exercises.tsx + AddExercises.dc.html) and the
// exercise detail (app/src/app/exercise/[id].tsx + Exercise.dc.html).
// Script: the search field types "supino inc" letter by letter (the app searches name ILIKE %text%, ordered by
// name), the list shows the catalog's "Supino Inclinado…" rows, the row's detail chevron is tapped and the
// detail opens with its photo (frames 0 ↔ 1 cross-fading, as AnimatedExerciseImage) and first instruction step.
import { asset } from "../../lib/asset";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Icon } from "../ui/Icon";
import { exerciseImage } from "../data";
import { EASE_OUT } from "./shared";

const STEPS = [
  { id: "idle", ms: 900 },
  { id: "typing", ms: 1300 },
  { id: "filtered", ms: 1500 },
  { id: "press", ms: 260 },
  { id: "open", ms: 1400 },
  { id: "hold", ms: 2400 },
] as const;

const QUERY = "supino inc";
const TYPE_MS = 85;

const MUSCLES = [
  "Peito",
  "Costas",
  "Ombros",
  "Bíceps",
  "Tríceps",
  "Antebraço",
  "Abdômen",
  "Quadríceps",
  "Posterior",
  "Glúteos",
  "Panturrilha",
];

type Row = {
  externalId: string;
  name: string;
  muscle: string;
  equipment: string;
};

// First rows of the catalog with no filter (ordered by name).
const ALL_ROWS: Row[] = [
  {
    externalId: "Crunches",
    name: "Abdominais (Crunch)",
    muscle: "Abdômen",
    equipment: "Corpo",
  },
  {
    externalId: "3_4_Sit-Up",
    name: "Abdominal ¾",
    muscle: "Abdômen",
    equipment: "Corpo",
  },
  {
    externalId: "Jackknife_Sit-Up",
    name: "Abdominal Canivete",
    muscle: "Abdômen",
    equipment: "Corpo",
  },
];

// name ILIKE '%supino inc%' ORDER BY name: catalog rows with photos, minus the two "…com Halteres (Pegada
// Neutra)" variants, which truncate to the same text as "…com Halteres" at this width.
const SUPINO_ROWS: Row[] = [
  {
    externalId: "Barbell_Incline_Bench_Press_-_Medium_Grip",
    name: "Supino Inclinado com Barra - Pegada Média",
    muscle: "Peito",
    equipment: "Barra",
  },
  {
    externalId: "Incline_Dumbbell_Press",
    name: "Supino Inclinado com Halteres",
    muscle: "Peito",
    equipment: "Haltere",
  },
  {
    externalId: "Leverage_Incline_Chest_Press",
    name: "Supino Inclinado na Máquina Articulada",
    muscle: "Peito",
    equipment: "Máquina",
  },
  {
    externalId: "Incline_Cable_Chest_Press",
    name: "Supino Inclinado na Polia",
    muscle: "Peito",
    equipment: "Cabo",
  },
  {
    externalId: "Smith_Machine_Incline_Bench_Press",
    name: "Supino Inclinado no Smith",
    muscle: "Peito",
    equipment: "Máquina",
  },
];

const OPEN_INDEX = 1; // Supino Inclinado com Halteres

// Exercise row (catalog: Incline_Dumbbell_Press).
const DETAIL = {
  name: "Supino Inclinado com Halteres",
  difficulty: "Iniciante",
  tags: ["Ombros", "Tríceps", "Haltere", "Força"],
  firstStep:
    "Deite-se em um banco inclinado com um halter em cada mão apoiados sobre as coxas. As palmas devem estar voltadas uma para a outra.",
  frame0: exerciseImage("Incline_Dumbbell_Press"),
  frame1: asset("/demo/exercises/Incline_Dumbbell_Press-1.jpg"),
};

function ExerciseRow({ row, pressed }: { row: Row; pressed?: boolean }) {
  return (
    <div className="ds-lib-row">
      <span className="ds-lib-row__main">
        <span className="ds-lib-check" />
        <img
          className="ds-lib-row__tile"
          src={exerciseImage(row.externalId)}
          alt=""
          draggable={false}
        />
        <span className="ds-lib-row__info">
          <span className="ds-lib-row__name ds-ellipsis">{row.name}</span>
          <span className="ds-lib-row__meta ds-ellipsis">
            {row.muscle} · {row.equipment}
          </span>
        </span>
      </span>
      <motion.span
        className="ds-lib-row__detail"
        initial={false}
        animate={{ scale: pressed ? 0.97 : 1 }}
        transition={{ duration: 0.16, ease: EASE_OUT }}
      >
        <Icon name="chevron-right" size={18} color="var(--text-secondary)" />
      </motion.span>
    </div>
  );
}

function ExerciseDetail({
  reduced,
  animateFrames,
}: {
  reduced: boolean;
  animateFrames: boolean;
}) {
  return (
    <div className="ds-lib-detail">
      <div className="ds-lib-detail__hero">
        <img
          className="ds-lib-detail__img"
          src={DETAIL.frame0}
          alt=""
          draggable={false}
        />
        {reduced ? null : (
          <img
            className={`ds-lib-detail__img ds-lib-detail__frame1${animateFrames ? " is-playing" : ""}`}
            src={DETAIL.frame1}
            alt=""
            draggable={false}
          />
        )}
        <span className="ds-back ds-lib-detail__back">
          <Icon name="chevron-left" size={20} color="var(--text)" />
        </span>
      </div>
      <div className="ds-lib-detail__body">
        <div className="ds-lib-detail__titleRow">
          <span className="ds-display ds-lib-detail__name">{DETAIL.name}</span>
          <span className="ds-lib-detail__badge">{DETAIL.difficulty}</span>
        </div>
        <div className="ds-lib-detail__tags">
          <span className="ds-lib-tag ds-lib-tag--primary">Peito</span>
          {DETAIL.tags.map((t) => (
            <span key={t} className="ds-lib-tag">
              {t}
            </span>
          ))}
        </div>
        <div className="ds-lib-cal">
          <span className="ds-lib-cal__title">Gasto calórico (estimativa)</span>
          <span className="ds-lib-cal__grid">
            <span className="ds-lib-cal__cell">
              <span className="ds-display ds-lib-cal__value">≈ 0.45</span>
              <span className="ds-lib-cal__label">kcal por repetição</span>
            </span>
            <span className="ds-lib-cal__cell">
              <span className="ds-display ds-lib-cal__value">≈ 5</span>
              <span className="ds-lib-cal__label">
                kcal por série (12 reps)
              </span>
            </span>
          </span>
          <span className="ds-lib-cal__note">
            Estimativa baseada no seu peso e no tipo de exercício.
          </span>
        </div>
        <div className="ds-lib-detail__section">
          <span className="ds-display ds-lib-detail__sectionTitle">
            Instruções
          </span>
          <p className="ds-lib-detail__para">{DETAIL.firstStep}</p>
        </div>
      </div>
    </div>
  );
}

export function LibraryDemo() {
  const { step, index, active, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const typingIdx = 1;
  const [typed, setTyped] = useState(reduced ? QUERY.length : 0);

  // Types the query one letter at a time during `typing`; full text after it, empty before it.
  useEffect(() => {
    if (reduced || index > typingIdx) {
      setTyped(QUERY.length);
      return;
    }
    setTyped(0);
    if (index < typingIdx) return;
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= QUERY.length) clearInterval(t);
    }, TYPE_MS);
    return () => clearInterval(t);
  }, [index, reduced]);

  const text = QUERY.slice(0, typed);
  const searching = text.length > 0;
  const showResults = index >= 2;
  const detailOpen = index >= 4;
  const focused = index >= typingIdx;

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-lib">
          <div className="ds-lib__top">
            <div className="ds-lib__topRow">
              <span className="ds-back">
                <Icon name="chevron-left" size={20} color="var(--text)" />
              </span>
              <span className="ds-display ds-lib__title">
                Adicionar exercícios
              </span>
            </div>
            <div className={`ds-lib-search${focused ? " is-focused" : ""}`}>
              <span className="ds-lib-search__ring" />
              <span className="ds-lib-search__field">
                <Icon name="search" size={18} color="var(--text-secondary)" />
                {searching ? (
                  <span className="ds-lib-search__text">
                    {text}
                    {focused && !detailOpen ? (
                      <span className="ds-lib-search__caret" />
                    ) : null}
                  </span>
                ) : (
                  <span className="ds-lib-search__placeholder">
                    {focused ? <span className="ds-lib-search__caret" /> : null}
                    Buscar exercício...
                  </span>
                )}
              </span>
            </div>
          </div>

          <div className="ds-lib__list">
            {!searching ? (
              <>
                <div className="ds-lib__muscles">
                  <span className="ds-display ds-lib__section">
                    Toque em um músculo
                  </span>
                  <div className="ds-lib__chips">
                    {MUSCLES.map((m) => (
                      <Chip key={m} label={m} />
                    ))}
                  </div>
                </div>
                {ALL_ROWS.map((r) => (
                  <ExerciseRow key={r.externalId} row={r} />
                ))}
              </>
            ) : (
              SUPINO_ROWS.map((r, i) => (
                <motion.div
                  key={r.externalId}
                  initial={false}
                  animate={
                    showResults ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                  }
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: showResults ? 0.34 : 0.12,
                          ease: EASE_OUT,
                          delay: showResults ? i * 0.04 : 0,
                        }
                  }
                >
                  <ExerciseRow
                    row={r}
                    pressed={step === "press" && i === OPEN_INDEX}
                  />
                </motion.div>
              ))
            )}
          </div>

          <div className="ds-lib__footer">
            <span className="ds-lib__fade" />
            <span className="ds-display ds-lib__count">
              <span className="ds-lib__countNum">0</span> selecionados
            </span>
            <Button
              title="Selecione exercícios"
              size="lg"
              disabled
              className="ds-lib__cta"
            />
          </div>

          <AnimatePresence initial={false}>
            {detailOpen ? (
              <motion.div
                key="detail"
                className="ds-lib__detailLayer"
                initial={reduced ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: { duration: 0 } }
                    : {
                        opacity: 0,
                        transition: { duration: 0.2, ease: EASE_OUT },
                      }
                }
                transition={
                  reduced ? { duration: 0 } : { duration: 0.34, ease: EASE_OUT }
                }
              >
                <ExerciseDetail reduced={reduced} animateFrames={active} />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}
