import { WorkoutExercise} from "./models";
import { SetRow } from "./SetRow";

export function ExerciseCard({workoutExercise} : {workoutExercise: WorkoutExercise}){
    return (
        <li>
            <h3>{workoutExercise.exercise.name}</h3>
            <ul>
                {workoutExercise.sets.map((set, index) =>(
                    <SetRow key = {set.id} set = {set} index = {index}></SetRow>
                ))}
            </ul>
        </li>
    )
}