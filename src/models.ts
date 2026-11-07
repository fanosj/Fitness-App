export interface Exercise {
    id : number;
    name : string;
    muscleGroups : string[];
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
} 