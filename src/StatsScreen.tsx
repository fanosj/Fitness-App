import { useState } from "preact/hooks";
import { format, getPointsForExercise } from "./helperFunctions";
import { MenuButton } from "./MenuButton";
import { Exercise, Workout, WorkoutExercise } from "./models";
import { ProgressChart } from "./ProgressChart";
import "./StatsScreen.css";
import { ExercisePicker } from "./ExercisePicker";

export function StatsScreen({
  onClick,
  workoutList,
  exercises
}: {
  onClick: () => void;
  workoutList: Workout[];
  exercises : Exercise[]
}) {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [choice, setChoice] = useState<Exercise | null>(null)
  function onSelect(exercise : Exercise) {
    setChoice(exercise)
    setIsOpen(false)
  }
  return (
    <div className="screen">
      <header className="screen-header">
        <MenuButton variant="back" icon="arrow_back" name="Vissza" onClick={onClick}></MenuButton>
        <h1 className="screen-header__title">Statisztika</h1>
      </header>
      <h2 className="section-title">Fejlődés</h2>
      <button className="stats-select" onClick={() => setIsOpen(!isOpen)}>
        <span className="icon stats-select__icon" aria-hidden="true">fitness_center</span>
        <span className="stats-select__label">Válassz feladatot</span>
        <span className="icon" aria-hidden="true">expand_more</span>
      </button>
      {choice !== null && <ProgressChart points={getPointsForExercise(choice.id, workoutList)}></ProgressChart>}
      <h2 className="section-title">Korábbi edzések</h2>
      {workoutList.length === 0 ? (
        <div className="empty-state">
          <span className="icon" aria-hidden="true">history</span>
          <p>Még nincs befejezett edzésed</p>
        </div>
      ) : (
        //érdemes e külön komponensbe tenni ezt?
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
                {format(workout.duration, true)}
              </span>
            </li>
          ))}
        </ul>
      )}
      {isOpen && (
        <div className="stats-picker-overlay">
          <ExercisePicker exercises={exercises} onClose={() => setIsOpen(!isOpen)} onSelect={onSelect}></ExercisePicker>
        </div>
      )}
    </div>
  );
}
