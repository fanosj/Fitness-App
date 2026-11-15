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
        Folyamatban lévő edzés <Timer showHour = {true} startTime={startTime}></Timer>
      </button>
      <button className={"workout-panel__discard"} onClick={() => setIsDialogOpen(true)}>
        Edzés elvetése
      </button>
      {isDialogOpen && <ConfirmDialog text = "Biztosan elveted az edzést?" onCancel={() => setIsDialogOpen(false)} onConfirm={() => {setIsDialogOpen(false); onDiscardWorkout()}}></ConfirmDialog>}
    </div>
  );
}
