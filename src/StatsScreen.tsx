import { useState } from "preact/hooks";
import { format, getPointsForExercise } from "./helperFunctions";
import { MenuButton } from "./MenuButton";
import { Exercise, LibraryStatus, Workout } from "./models";
import { ProgressChart } from "./ProgressChart";
import "./StatsScreen.css";
import { ExercisePicker } from "./ExercisePicker";
import { WorkoutHistoryList } from "./WorkoutHistoryList";

/**Statisztika menü komponense, itt érthetők el a grafikonok az egyes feladatokhoz, 
 * valamint az előző edzések is itt vannak felsorolva */
export function StatsScreen({
  /**visszalépés esetén */
  onBack,
  /**Előző edzések listája */
  workoutList,
  /**A feladatok listája */
  exercises,
  /**api lekérdezés státusza */
  status,
}: {
  onBack: () => void;
  workoutList: Workout[];
  exercises: Exercise[];
  status: LibraryStatus;
}) {
  /**meg van-e nyitva a feladatválasztó */
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  /**a kiválasztott feladat, ha nincs semmi akkor null */
  const [choice, setChoice] = useState<Exercise | null>(null);
  // ezzel lehet beállítani a kiválasztott feladatot a exercisePicker-ben
  function onSelect(exercise: Exercise) {
    setChoice(exercise);
    setIsPickerOpen(false);
  }
  return (
    <div className="screen">
      <header className="screen-header">
        <MenuButton
          variant="back"
          icon="arrow_back"
          name="Back"
          onClick={onBack}
        ></MenuButton>
        <h1 className="screen-header__title">Statistics</h1>
      </header>
      <h2 className="section-title">Progress</h2>
      <button
        className="stats-select"
        onClick={() => setIsPickerOpen(!isPickerOpen)}
      >
        <span className="icon stats-select__icon" aria-hidden="true">
          fitness_center
        </span>
        <span className="stats-select__label">
          {
          //ha a choice null akkor Choose an exercise jelenik meg a grafikon helyett
          choice?.name ?? "Choose an exercise"}
        </span>
        <span className="icon" aria-hidden="true">
          expand_more
        </span>
      </button>
      {choice !== null ? (
        <ProgressChart
          points={getPointsForExercise(choice.id, workoutList)}
        ></ProgressChart>
      ) : (
        <div className="empty-state">
          <span className="icon" aria-hidden="true">
            show_chart
          </span>
          <p>Choose an exercise to see your progress</p>
        </div>
      )}
      <h2 className="section-title">Workout history</h2>
      {
      //ha nincs még befejezett edzés akkor No finished workouts yet jelenik meg
      workoutList.length === 0 ? (
        <div className="empty-state">
          <span className="icon" aria-hidden="true">
            history
          </span>
          <p>No finished workouts yet</p>
        </div>
      ) : (
        <WorkoutHistoryList workoutList={workoutList}></WorkoutHistoryList>
      )}
      {isPickerOpen && (
        <div className="stats-picker-overlay">
          <ExercisePicker
            exercises={exercises}
            onClose={() => setIsPickerOpen(false)}
            onSelect={onSelect}
            title="Choose exercise"
            status={status}
          ></ExercisePicker>
        </div>
      )}
    </div>
  );
}
