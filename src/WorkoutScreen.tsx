import { useState } from "preact/hooks";
import { ExerciseCard } from "./ExerciseCard";
import { MenuButton } from "./MenuButton";
import type { WorkoutExercise } from "./models";
import { ExercisePicker } from "./ExercisePicker";
import { exerciseLibrary } from "./exercises";


export function WorkoutScreen({ onClick }: { onClick: () => void }) {

    const [exerciseList, setExerciseList] = useState<WorkoutExercise[]>([])
    const [isOpen, setIsOpen] = useState<boolean>(false)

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
                                <ExerciseCard key={exercise.id} workoutExercise={exercise}></ExerciseCard>
                            ))}
                        </ul>
                    )
                }
                <MenuButton name="Új feladat" onClick={() => setIsOpen(true)}></MenuButton>
            </div>
            :
            <div>
                <ExercisePicker exercises={exerciseLibrary} onClose={() => setIsOpen(false)}></ExercisePicker>
            </div>
    )
}
