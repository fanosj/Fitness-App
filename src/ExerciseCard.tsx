import { WorkoutExercise, WorkoutSet} from "./models";
import { SetRow } from "./SetRow";

export function ExerciseCard({workoutExercise, onSetChange, onAdd, onDelete} : {
    workoutExercise: WorkoutExercise, 
    onSetChange : (workoutExercise: WorkoutExercise, workoutSet : WorkoutSet) => void, 
    onAdd : (workoutExercise : WorkoutExercise) => void,
    onDelete : (workoutExercise: WorkoutExercise, workoutSet : WorkoutSet) => void
}){
    return (
        <li>
            <h3>{workoutExercise.exercise.name}</h3>
            <ul>
                {workoutExercise.sets.map((set, index) =>(
                    <SetRow key = {set.id}  onDelete = {() => onDelete(workoutExercise, set) } set = {set} index = {index} onChange={(updatedSet) => onSetChange(workoutExercise, updatedSet)}></SetRow>
                ))}
            </ul>
            <button onClick={() => onAdd(workoutExercise)}>sorozat hozzáadása</button>
        </li>
    )
}