import { Timer } from "./Timer";

export function WorkoutDataPanel({
  startTime,
  onDiscardWorkout,
  onBackToWorkout
}: {
  startTime: number;
  onDiscardWorkout: () => void;
  onBackToWorkout : () => void;
}) {
  return (
    <div>
      <button onClick={onBackToWorkout}>
        Folyamatba lévő edzés <Timer startTime={startTime}></Timer>
      </button>
      <button onClick={onDiscardWorkout}>Edzés Elvetése</button>
    </div>
  );
}
