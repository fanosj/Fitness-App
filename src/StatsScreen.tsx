import { format } from "./helperFunctions";
import { MenuButton } from "./MenuButton";
import { Workout } from "./models";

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
        <ul>
            {workoutList.map((workout, index) => (
                <li key = {workout.id}>{index+1}. {new Date(workout.start).toLocaleString("hu-HU")} edzés eddig tartott :{format(workout.duration)}</li>
            ))}
        </ul>
    </div>
  );
}
