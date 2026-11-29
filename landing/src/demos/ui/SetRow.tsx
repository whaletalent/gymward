// Port of app/src/components/SetRow.tsx + session/SetCheck.tsx: one "Série | Peso | Reps" row on the
// light session sheet. Grid 40 | 1fr | 16 | 1fr | 48, gap 8 (SET_GRID).
import { Icon } from "./Icon";
import { useI18n } from "../../i18n/I18n";

export type SetCheckProps = {
  completed: boolean;
  /** Current row (first pending set): ink border instead of grey. */
  current?: boolean;
  /** Simulated tap: press scale 0.97. */
  pressed?: boolean;
};

export function SetCheck({ completed, current, pressed }: SetCheckProps) {
  const cls = [
    "demo-setcheck",
    completed ? "is-completed" : null,
    current ? "is-current" : null,
    pressed ? "is-pressed" : null,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={cls}>
      <span className="demo-setcheck__icon">
        <Icon name="check" size={20} strokeWidth={3} color="var(--green)" />
      </span>
    </span>
  );
}

export type SetRowProps = {
  setNumber: number;
  /** kg (decimal separator follows the locale). 0 → "—" when completed, "kg" placeholder when pending. */
  weight: number;
  reps: number;
  completed: boolean;
  /** First pending set: white row, ink border, highlighted fields. */
  current?: boolean;
  /** Pending row with the user's own values typed in; false shows the target as a ghost placeholder. */
  typed?: boolean;
  /** Simulated tap on the ✓. */
  checkPressed?: boolean;
};

export function SetRow({
  setNumber,
  weight,
  reps,
  completed,
  current = false,
  typed = false,
  checkPressed,
}: SetRowProps) {
  const { t, num } = useI18n();
  const formatWeight = (w: number) => num(w);
  const state = completed
    ? "is-completed"
    : current
      ? "is-current"
      : "is-pending";
  return (
    <div className={`demo-setrow ${state}`}>
      <span className="demo-setrow__label">
        {t.demo.setRow.label(num(setNumber))}
      </span>
      {completed ? (
        <>
          <span className="demo-setrow__value">
            {weight ? `${formatWeight(weight)} kg` : "—"}
          </span>
          <span className="demo-setrow__times">×</span>
          <span className="demo-setrow__value">{reps}</span>
        </>
      ) : (
        <>
          <span className={`demo-setrow__field${typed ? " is-typed" : ""}`}>
            {weight > 0
              ? current || typed
                ? formatWeight(weight)
                : `${formatWeight(weight)} kg`
              : "kg"}
          </span>
          <span className="demo-setrow__times">×</span>
          <span className={`demo-setrow__field${typed ? " is-typed" : ""}`}>
            {reps}
          </span>
        </>
      )}
      <span className="demo-setrow__check">
        <SetCheck
          completed={completed}
          current={current}
          pressed={checkPressed}
        />
      </span>
    </div>
  );
}
