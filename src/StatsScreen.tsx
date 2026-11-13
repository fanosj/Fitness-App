import { format, getPointsForExercise } from "./helperFunctions";
import { MenuButton } from "./MenuButton";
import { Workout } from "./models";
import { ProgressChart } from "./ProgressChart";
import "./StatsScreen.css";

export function StatsScreen({
  onClick,
  workoutList,
}: {
  onClick: () => void;
  workoutList: Workout[];
}) {
  return (
    <div className="screen">
      <header className="screen-header">
        <MenuButton variant="back" icon="arrow_back" name="Vissza" onClick={onClick}></MenuButton>
        <h1 className="screen-header__title">Statisztika</h1>
      </header>
      <h2 className="section-title">Fejlődés</h2>
      <ProgressChart points={getPointsForExercise(1, workoutList)}></ProgressChart>
      <h2 className="section-title">Korábbi edzések</h2>
      {workoutList.length === 0 ? (
        <div className="empty-state">
          <span className="icon" aria-hidden="true">history</span>
          <p>Még nincs befejezett edzésed</p>
        </div>
      ) : (
        <ul className="history-list">
          {workoutList.map((workout, index) => (
            <li className="history-item" key={workout.id}>
              <span className="icon history-item__icon" aria-hidden="true">event</span>
              <div className="history-item__body">
                <span className="history-item__title">{index + 1}. edzés</span>
                <span className="history-item__meta">
                  {new Date(workout.start).toLocaleString("hu-HU")}
                </span>
              </div>
              <span className="history-item__duration">
                <span className="icon" aria-hidden="true">timer</span>
                {format(workout.duration)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
