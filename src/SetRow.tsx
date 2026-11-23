import { WorkoutSet } from "./models";

/**
 * Ez a komponens egy darab sorozat egy adott feladathoz
 */
export function SetRow({
    /**maga a sorozat */
  set,
  /**az indexe a sorozatok között */
  index,
  /**adat változtatása esetén */
  onChange,
  /**törlés esetén */
  onDelete,
}: {
  set: WorkoutSet;
  index: number;
  onChange: (workoutSet: WorkoutSet) => void;
  onDelete: () => void;
}) {
  return (
    <li
      className={
        set.done ? "set-grid set-row set-row--done" : "set-grid set-row"
      }
    >
      <span className="set-row__index">{index + 1}</span>
      <input
        className="set-row__input"
        aria-label="Weight (kg)"
        type="number"
        onInput={(e) =>
          onChange({ ...set, weight: Number(e.currentTarget.value) })
        }
        value={set.weight}
      />
      <input
        className="set-row__input"
        aria-label="Reps"
        type="number"
        onInput={(e) =>
          onChange({ ...set, reps: Number(e.currentTarget.value) })
        }
        value={set.reps}
      />
      <button
        className="set-row__check"
        aria-label="Done"
        aria-pressed={set.done}
        onClick={() => onChange({ ...set, done: !set.done })}
      >
        <span className="icon" aria-hidden="true">
          check
        </span>
      </button>
      <button
        className="set-row__delete"
        aria-label="Delete set"
        onClick={onDelete}
      >
        <span className="icon" aria-hidden="true">
          delete
        </span>
      </button>
    </li>
  );
}
