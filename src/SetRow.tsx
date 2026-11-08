import { WorkoutSet } from "./models";

export function SetRow({set, index ,onChange} : {set : WorkoutSet, index : number, onChange : (workoutSet: WorkoutSet) => void}) {
    return (
        <li>
            {index + 1}. 
            <input type = "number" onInput={(e) => onChange({...set, weight :Number(e.currentTarget.value) })} value = {set.weight}/> kg 
            <input type = "number" onInput={(e) => onChange({...set, reps :Number(e.currentTarget.value) })} value = {set.reps}/> ismétlés 
            <button onClick={() => onChange({...set, done : !set.done})}>{set.done ? "✅" : "❌"}</button>
        </li>
    )
}