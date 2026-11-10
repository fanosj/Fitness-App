import { Timer } from "./Timer";
import "./WorkoutDataPanel.css"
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
    <div className={"workout-panel"}>
      <button className={"workout-panel__resume"} onClick={onBackToWorkout}>
        Folyamatban lévő edzés <Timer startTime={startTime}></Timer>
      </button>
      <button className = {"workout-panel__discard"} onClick={onDiscardWorkout}>Edzés elvetése</button>
    </div>
  );
}
