import { format, getPointsForExercise } from "./helperFunctions";
import { MenuButton } from "./MenuButton";
import { Workout } from "./models";
import { ProgressChart } from "./ProgressChart";

export function StatsScreen({
  onClick,
  workoutList,
}: {
  onClick: () => void;
  workoutList: Workout[];
}) {
  return (
    <div>
      <MenuButton name="Vissza" onClick={onClick}></MenuButton>
      {workoutList.length === 0 ? (
        <p>Még nincs befejezett edzésed</p>
      ) : (
        <ul>
          {workoutList.map((workout, index) => (
            <li key={workout.id}>
              {index + 1}. {new Date(workout.start).toLocaleString("hu-HU")}{" "}
              edzés eddig tartott :{format(workout.duration)}
            </li>
          ))}
        </ul>
      )}
      <ProgressChart points={getPointsForExercise(1, workoutList)}></ProgressChart>
    </div>
  );
}
