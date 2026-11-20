export interface Exercise {
    id : number;
    name : string;
    muscleGroups : string[];
    secondaryMuscleGroups : string[]
    category : string;
    equipment : string[];
    pictureUrl : string | null;
}
export interface WorkoutSet {
    id : number;
    weight : number;
    reps : number;
    done : boolean;
}
export interface WorkoutExercise {
    id  : number;
    exercise : Exercise;
    sets : WorkoutSet[];
    restTime : number;
} 
export interface Workout {
    id : number;
    workoutExercises : WorkoutExercise[];
    duration : number;
    start : number 
}
export interface Point {
    date : number;
    weight : number;
}
export type LibraryStatus = "loading" | "ready" | "error"