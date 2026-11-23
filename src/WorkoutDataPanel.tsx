import { useState } from "preact/hooks";
import { Timer } from "./Timer";
import "./WorkoutDataPanel.css";
import { ConfirmDialog } from "./ConfirmDialog";
/**
 * Ez a komponens az a panel, ami megjelenik amikor az edzés menüpontból visszamegyünk a főmenübe és alul látható
 * erre kattintva is vissza lehet jutni az edzéshez, valamint itt lehet kitörölni az edzést ha nem akarjuk befejezni 
 * vagy véletlen indítottuk el, mutatja mennyi ideje megy a jelenlegi edzés
 */
export function WorkoutDataPanel({
  /**edzés kezdetének az ideje */
  startTime,
  /**Ha el akarjuk dobni az edzést */
  onDiscardWorkout,
  /**Visszalépés az edzés menüpontba */
  onBackToWorkout,
}: {
  startTime: number;
  onDiscardWorkout: () => void;
  onBackToWorkout: () => void;
}) {
  /**Ez mutatja, hogy éppen meg van-e nyitva ConfirmDialog*/
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  return (
    <div className={"workout-panel"}>
      <button className={"workout-panel__resume"} onClick={onBackToWorkout}>
        Workout in progress{" "}
        <Timer showHour={true} startTime={startTime}></Timer>
      </button>
      <button
        className={"workout-panel__discard"}
        onClick={() => setIsDialogOpen(true)}
      >
        Discard workout
      </button>
      {isDialogOpen && (
        <ConfirmDialog
          text="Are you sure you want to discard this workout?"
          onCancel={() => setIsDialogOpen(false)}
          onConfirm={() => {
            setIsDialogOpen(false);
            onDiscardWorkout();
          }}
        ></ConfirmDialog>
      )}
    </div>
  );
}
