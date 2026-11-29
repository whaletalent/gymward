// Rest (app/src/components/session/RestScreen.tsx + Toast.tsx + Rest.dc.html): the ring empties linearly while
// the clock counts 1:00 → 0:52; the PR toast springs in from the top mid-rest.
import { useRef } from "react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { EXERCISES, exerciseImage } from "../data";
import { PrToast, RestView } from "./shared";

type StepId = "count" | "prToast" | "hold";
const STEPS: readonly { id: StepId; ms: number }[] = [
  { id: "count", ms: 2400 },
  { id: "prToast", ms: 3100 },
  { id: "hold", ms: 2500 },
];
// "Recordes" variant: opens on the PR toast, with the countdown already 4 s in.
const PR_STEPS = STEPS.slice(1);

// The countdown spans the whole script (2400 + 3100 + 2500 = 8000 ms = 8 s of rest).
const runMs = (steps: readonly { ms: number }[]) =>
  steps.reduce((t, s) => t + s.ms, 0);
const PR = { weight: "62,5", reps: 12 };

export function RestDemo({ startAt }: { startAt?: "prToast" } = {}) {
  const steps = startAt === "prToast" ? PR_STEPS : STEPS;
  const { step, active, ref } = useDemoScript(steps);
  const reduced = useReducedMotionMedia();

  // Restart the countdown each time the script loops back to "count".
  const cycle = useRef(0);
  const last = useRef(step);
  if (step !== last.current) {
    if (step === steps[0].id) cycle.current += 1;
    last.current = step;
  }

  return (
    <div ref={ref}>
      <PhoneFrame>
        <RestView
          key={cycle.current}
          totalSec={EXERCISES.bench.restSec}
          fromSec={startAt === "prToast" ? 56 : 60}
          toSec={52}
          runMs={runMs(steps)}
          playing={active}
          reduced={reduced}
          nextLabel={EXERCISES.incline.name}
          nextImage={exerciseImage(EXERCISES.incline.externalId)}
        />
        <PrToast
          visible={step !== "count"}
          reduced={reduced}
          title="Novo recorde!"
          message={`${EXERCISES.bench.short} — ${PR.weight} kg × ${PR.reps}`}
        />
      </PhoneFrame>
    </div>
  );
}

// Same screen as Descanso, but opening on the new-record toast.
export function RecordsDemo() {
  return <RestDemo startAt="prToast" />;
}
