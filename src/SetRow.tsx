import { WorkoutSet } from "./models";

export function SetRow({set, index} : {set : WorkoutSet, index : number}) {
    return (
        <li>
            {index + 1} {set.weight} kg {set.reps} ismétlés {set.done ? "✅" : "❌"}
        </li>
    )
}