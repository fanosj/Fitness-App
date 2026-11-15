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
    //todo: store excercise id instead of the whole object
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
    id : number;
    date : number;
    weight : number;
}