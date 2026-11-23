/**Egy feladat az applikációban*/
export interface Exercise {
  id: number;
  name: string;
  muscleGroups: string[];
  secondaryMuscleGroups: string[];
  category: string;
  equipment: string[];
  pictureUrl: string | null;
}
/**Egy feladathoz tartozó sorozat */
export interface WorkoutSet {
  id: number;
  weight: number;
  reps: number;
  done: boolean;
}
/**Egy edzésben ezeket tároljuk el, tartalmaz sorozatokat és magát a feladatot valamint a pihenőidőt is */
export interface WorkoutExercise {
  id: number;
  exercise: Exercise;
  sets: WorkoutSet[];
  restTime: number;
}
/**Egy edzés, ami tartalmazza az WorkoutExercise-okat és az edzés hosszát meg kezdeti idejét */
export interface Workout {
  id: number;
  workoutExercises: WorkoutExercise[];
  duration: number;
  start: number;
}
/**A statisztikában a jelölt pontok ebben vannak elmentve egy súlyt és időpontot tartalmaz */
export interface Point {
  date: number;
  weight: number;
}
/**Az api kérés lehetséges státuszai */
export type LibraryStatus = "loading" | "ready" | "error";
