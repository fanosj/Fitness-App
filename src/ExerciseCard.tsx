import { WorkoutExercise, WorkoutSet} from "./models";
import { SetRow } from "./SetRow";

export function ExerciseCard({workoutExercise, onChange, onAdd} : {workoutExercise: WorkoutExercise, onChange : (ws : WorkoutSet) => void, onAdd : (we : WorkoutExercise) => void}){
    return (
        <li>
            <h3>{workoutExercise.exercise.name}</h3>
            <ul>
                {workoutExercise.sets.map((set, index) =>(
                    <SetRow key = {set.id} set = {set} index = {index} onChange={onChange}></SetRow>
                ))}
                <button onClick={() => onAdd(workoutExercise)}>sorozat hozzáadása</button>
            </ul>
        </li>
    )
}