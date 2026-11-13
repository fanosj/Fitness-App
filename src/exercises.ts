import { APIdata, loadExercises, toExercise } from "./exerciseAPI";
import { Exercise, WorkoutSet } from "./models";

const data = await loadExercises()
export const exerciseLibrary = data.results.map(toExercise)
console.log(exerciseLibrary)
