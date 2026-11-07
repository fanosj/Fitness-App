import { WorkoutExercise, WorkoutSet} from "./models";
import { SetRow } from "./SetRow";

export function ExerciseCard({workoutExercise, onChange} : {workoutExercise: WorkoutExercise, onChange : (ws : WorkoutSet) => void}){
    return (
        <li>
            <h3>{workoutExercise.exercise.name}</h3>
            <ul>
                {workoutExercise.sets.map((set, index) =>(
                    <SetRow key = {set.id} set = {set} index = {index} onChange={onChange}></SetRow>
                ))}
            </ul>
        </li>
    )
}