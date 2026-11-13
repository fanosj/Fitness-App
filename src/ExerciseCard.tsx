import { WorkoutExercise, WorkoutSet} from "./models";
import { SetRow } from "./SetRow";
import "./ExerciseCard.css";

export function ExerciseCard({workoutExercise, onSetChange, onAdd, onDelete, onRemoveExercise} : {
    workoutExercise: WorkoutExercise,
    onSetChange : (workoutExercise: WorkoutExercise, workoutSet : WorkoutSet) => void,
    onAdd : (workoutExercise : WorkoutExercise) => void,
    onDelete : (workoutExercise: WorkoutExercise, workoutSet : WorkoutSet) => void
    onRemoveExercise : (workoutExercise : WorkoutExercise) => void
}){
    return (
        <li className="exercise-card">
            <div className="exercise-card__header">
                <span className="icon exercise-card__avatar" aria-hidden="true">fitness_center</span>
                <h3 className="exercise-card__title">{workoutExercise.exercise.name}</h3>
                <button className="exercise-card__remove" aria-label="Gyakorlat törlése" onClick = {() => onRemoveExercise(workoutExercise)}><span className="icon" aria-hidden = "true">delete</span></button>
            </div>
            <div className="set-grid set-grid--head" aria-hidden="true">
                <span>Sorozat</span>
                <span>kg</span>
                <span>Ismétlés</span>
                <span className="icon">check</span>
                <span></span>
            </div>
            <ul>
                {workoutExercise.sets.map((set, index) =>(
                    <SetRow key = {set.id}  onDelete = {() => onDelete(workoutExercise, set) } set = {set} index = {index} onChange={(updatedSet) => onSetChange(workoutExercise, updatedSet)}></SetRow>
                ))}
            </ul>
            <button className="exercise-card__add-set" onClick={() => onAdd(workoutExercise)}>
                <span className="icon" aria-hidden="true">add</span>
                Sorozat hozzáadása
            </button>
        </li>
    )
}
