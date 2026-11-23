import { format } from "./helperFunctions";
import { Workout } from "./models";

/**
 * Ebben a komponensben jelennek meg az előző edzések amiket a statisztikában jelenítünk meg
 */
export function WorkoutHistoryList({
  /**az eddigi edzések */
  workoutList,
}: {
  workoutList: Workout[];
}) {
  return (
    <ul className="history-list">
      {workoutList.map((workout, index) => (
        <li className="history-item" key={workout.id}>
          <span className="icon history-item__icon" aria-hidden="true">
            event
          </span>
          <div className="history-item__body">
            <span className="history-item__title">Workout {index + 1}</span>
            <span className="history-item__meta">
              {
                //ms-ből pontos napot csinál, angol időformátum szerint
              new Date(workout.start).toLocaleString("en-GB")}
            </span>
          </div>
          <span className="history-item__duration">
            <span className="icon" aria-hidden="true">
              timer
            </span>
            {format(workout.duration, true)}
          </span>
        </li>
      ))}
    </ul>
  );
}
