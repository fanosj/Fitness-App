import { MenuButton } from "./MenuButton";
import { Exercise } from "./models";

export function ExercisePicker({exercises, onClose}:{exercises: Exercise[], onClose : () => void}){
    return (
        <div>
            <MenuButton name = "Vissza" onClick={onClose}></MenuButton>
            <ul>
                {exercises.map(exercise => (
                    <li key = {exercise.id}> <button >{exercise.name}</button></li>
                ))}
            </ul>
        </div>
    )
}