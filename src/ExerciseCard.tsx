import { WorkoutExercise, WorkoutSet } from "./models";
import { SetRow } from "./SetRow";
import "./ExerciseCard.css";
import { format } from "./helperFunctions";

// választható pihenőidők ms-ben: 0, 15 mp, 30 mp, … 5 perc
const REST_OPTIONS = Array.from({ length: 21 }, (_, i) => i * 15 * 1000);

/**Ez a komponens jeleníti meg az edzésben szereplő egy feladat sorozatait és minden egyéb információját */
export function ExerciseCard({
  /**Ezt a kapott WorkoutExercise-ot fogja megjeleníteni */
  workoutExercise,
  /**Ez hívódik meg ha változtatunk a sorozaton*/
  onSetChange,
  /**Ez hívódik meg ha hozzáadunk egy sorozatot */
  onAddSet,
  /**Ez hívódik meg ha kitörlünk egy sorozatot */
  onDeleteSet,
  /**Ez hívódik meg ha kitöröljük az adott feladatot teljesen*/
  onRemoveExercise,
  /**Ezzel állítható be a pihenőidő */
  onSetRestTime,
}: {
  workoutExercise: WorkoutExercise;
  onSetChange: (
    workoutExercise: WorkoutExercise,
    workoutSet: WorkoutSet,
  ) => void;
  onAddSet: (workoutExercise: WorkoutExercise) => void;
  onDeleteSet: (
    workoutExercise: WorkoutExercise,
    workoutSet: WorkoutSet,
  ) => void;
  onRemoveExercise: (workoutExercise: WorkoutExercise) => void;
  onSetRestTime: (workoutExercise: WorkoutExercise, time: number) => void;
}) {
  return (
    <li className="exercise-card">
      <div className="exercise-card__header">
        <span className="icon exercise-card__avatar" aria-hidden="true">
          fitness_center
        </span>
        <h3 className="exercise-card__title">
          {workoutExercise.exercise.name}
        </h3>
        <button
          className="exercise-card__remove"
          aria-label="Remove exercise"
          onClick={() => onRemoveExercise(workoutExercise)}
        >
          <span className="icon" aria-hidden="true">
            delete
          </span>
        </button>
      </div>
      <label className="exercise-card__rest">
        <span className="icon" aria-hidden="true">
          timer
        </span>
        Rest
        <select
          className="exercise-card__rest-select"
          value={workoutExercise.restTime}
          //jelenlegi kiválasztott értékre kerül a restTime
          onChange={(e) =>
            onSetRestTime(workoutExercise, Number(e.currentTarget.value))
          }
        >
          {
            // Kis szépítés, ha 0 a restTime akkor Off-ot ír
          REST_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === 0 ? "Off" : format(option, false)}
            </option>
          ))}
        </select>
      </label>
      <div className="set-grid set-grid--head" aria-hidden="true">
        <span>Set</span>
        <span>kg</span>
        <span>Reps</span>
        <span className="icon">check</span>
        <span></span>
      </div>
      <ul>
        {workoutExercise.sets.map((set, index) => (
          <SetRow
            key={set.id}
            onDelete={() => onDeleteSet(workoutExercise, set)}
            set={set}
            index={index}
            onChange={(updatedSet) => onSetChange(workoutExercise, updatedSet)}
          ></SetRow>
        ))}
      </ul>
      <button
        className="exercise-card__add-set"
        onClick={() => onAddSet(workoutExercise)}
      >
        <span className="icon" aria-hidden="true">
          add
        </span>
        Add set
      </button>
    </li>
  );
}
