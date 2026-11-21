import { format } from "./helperFunctions";
import { Workout } from "./models";

export function WorkoutHistoryList({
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
              {new Date(workout.start).toLocaleString("en-GB")}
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
