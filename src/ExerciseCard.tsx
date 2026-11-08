import { WorkoutExercise, WorkoutSet} from "./models";
import { SetRow } from "./SetRow";

export function ExerciseCard({workoutExercise, onChange, onAdd} : {workoutExercise: WorkoutExercise, onChange : (id: number,workoutSet : WorkoutSet) => void, onAdd : (workoutExercise : WorkoutExercise) => void}){
    return (
        <li>
            <h3>{workoutExercise.exercise.name}</h3>
            <ul>
                {workoutExercise.sets.map((set, index) =>(
                    <SetRow key = {set.id} set = {set} index = {index} onChange={(updatedSet) => onChange(workoutExercise.id, updatedSet)}></SetRow>
                ))}
            </ul>
            <button onClick={() => onAdd(workoutExercise)}>sorozat hozzáadása</button>
        </li>
    )
}