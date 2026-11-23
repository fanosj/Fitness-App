import { Exercise} from "./models";

/**Ez a backup library, ha nem sikerült az api kérés vagy éppen tart még, vagy bármilyen probléma keletkezik a
 * local storage-dzsal
 */
export const defaultExerciseLibrary : Exercise[] = [
      {
    id: 73,
    name: "Bench Press",
    category: "Chest",
    muscleGroups: ["Chest"],
    secondaryMuscleGroups: ["Shoulders", "Triceps"],
    equipment: ["Barbell", "Bench"],
    pictureUrl : null
  },
  {
    id: 91,
    name: "Biceps Curls With Barbell",
    category: "Arms",
    muscleGroups: ["Biceps"],
    secondaryMuscleGroups: ["Brachialis"],
    equipment: ["Barbell"],
    pictureUrl : null
  },
  {
    id: 475,
    name: "Pull-ups",
    category: "Back",
    muscleGroups: ["Lats"],
    secondaryMuscleGroups: ["Shoulders", "Biceps", "Trapezius"],
    equipment: ["Pull-up bar"],
    pictureUrl : null
  },
]
