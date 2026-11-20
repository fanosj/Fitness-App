import { useState } from "preact/hooks";
import { Timer } from "./Timer";
import "./WorkoutDataPanel.css";
import { ConfirmDialog } from "./ConfirmDialog";
export function WorkoutDataPanel({
  startTime,
  onDiscardWorkout,
  onBackToWorkout,
}: {
  startTime: number;
  onDiscardWorkout: () => void;
  onBackToWorkout: () => void;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false) 
  return (
    <div className={"workout-panel"}>
      <button className={"workout-panel__resume"} onClick={onBackToWorkout}>
        Workout in progress <Timer showHour = {true} startTime={startTime}></Timer>
      </button>
      <button className={"workout-panel__discard"} onClick={() => setIsDialogOpen(true)}>
        Discard workout
      </button>
      {isDialogOpen && <ConfirmDialog text = "Are you sure you want to discard this workout?" onCancel={() => setIsDialogOpen(false)} onConfirm={() => {setIsDialogOpen(false); onDiscardWorkout()}}></ConfirmDialog>}
    </div>
  );
}
