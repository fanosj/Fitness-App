import { useState } from "preact/hooks";
import { ExerciseCard } from "./ExerciseCard";
import { MenuButton } from "./MenuButton";
import type { Exercise, WorkoutExercise, WorkoutSet } from "./models";
import { ExercisePicker } from "./ExercisePicker";
import { exerciseLibrary } from "./exercises";


export function WorkoutScreen({ onClick }: { onClick: () => void }) {

    const [exerciseList, setExerciseList] = useState<WorkoutExercise[]>([])
    const [isOpen, setIsOpen] = useState<boolean>(false)

    function addExercise(exercise : Exercise) {
        const newWorkoutExercise : WorkoutExercise = {id : Date.now(), exercise : exercise, sets : [{id : Date.now(), weight : 0, reps : 0, done : false}]}
        const newExerciseList = [
            ...exerciseList,
            newWorkoutExercise
        ]
        setExerciseList(newExerciseList)
        setIsOpen(false)
    }

    function changeSet(id : number ,workoutSet : WorkoutSet){
        const newExerciseList : WorkoutExercise[] = exerciseList.map(exercise => 
            ( 
                {...exercise, sets: exercise.sets.map(set => (
                    set.id === workoutSet.id 
                    ? workoutSet
                    : set
                ))}
            ) 
        )
        setExerciseList(newExerciseList)
    }
    function addSet(workoutExercise : WorkoutExercise) {
        const newExerciseList : WorkoutExercise[] = exerciseList.map(exercise =>
            (
                workoutExercise.id === exercise.id 
                ? {...exercise, sets : [...exercise.sets,{id : Date.now(), weight : 0, reps : 0, done : false}]}
                : exercise
            )
        )
        setExerciseList(newExerciseList)
    }
    function updateSet(id : number, func : (workoutExercise: WorkoutExercise) => WorkoutExercise) {
        const newExerciseList : WorkoutExercise[] = exerciseList.map(exercise => 
            exercise.id === id 
            ? func(exercise)
            : exercise
        )
        setExerciseList(newExerciseList)
    }

    return (
        !isOpen ?
            <div>
                <MenuButton name="Vissza" onClick={onClick}></MenuButton>
                <h2>Feladatok:</h2>
                {exerciseList.length === 0 ?
                    (
                        <p>Még nincs feladat kiválasztva.</p>
                    ) :
                    (
                        <ul>
                            {exerciseList.map((exercise) => (
                                <ExerciseCard key={exercise.id} onAdd={addSet} workoutExercise={exercise} onChange={changeSet}></ExerciseCard>
                            ))}
                        </ul>
                    )
                }
                <MenuButton name="Új feladat" onClick={() => setIsOpen(true)}></MenuButton>
            </div>
            :
            <div>
                <ExercisePicker exercises={exerciseLibrary} onClose={() => setIsOpen(false)} onAdd={addExercise}></ExercisePicker>
            </div>
    )
}
