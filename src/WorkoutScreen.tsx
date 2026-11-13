import { useState } from "preact/hooks";
import { ExerciseCard } from "./ExerciseCard";
import { MenuButton } from "./MenuButton";
import type { Exercise, WorkoutExercise, WorkoutSet } from "./models";
import { ExercisePicker } from "./ExercisePicker";
import { Timer } from "./Timer";
import { ConfirmDialog } from "./ConfirmDialog";

export function WorkoutScreen({
  onClick,
  exerciseList,
  onExerciseListChange,
  startTime,
  onFinishWorkout,
  exerciseLibrary
}: {
  onClick: () => void;
  exerciseList: WorkoutExercise[];
  onExerciseListChange: (workoutExercises: WorkoutExercise[]) => void;
  startTime: number | null;
  onFinishWorkout: () => void;
  exerciseLibrary : Exercise[];
}) {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

  function addExercise(exercise: Exercise) {
    const newWorkoutExercise: WorkoutExercise = {
      id: Date.now(),
      exercise: exercise,
      sets: [{ id: Date.now(), weight: 0, reps: 0, done: false }],
    };
    const newExerciseList = [...exerciseList, newWorkoutExercise];
    onExerciseListChange(newExerciseList);
    setIsOpen(false);
  }
  function updateSet(workoutExercise: WorkoutExercise, workoutSet: WorkoutSet) {
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      sets: exerciseToChange.sets.map((set) =>
        set.id === workoutSet.id ? workoutSet : set,
      ),
    }));
  }
  function addSet(workoutExercise: WorkoutExercise) {
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      sets: [
        ...exerciseToChange.sets,
        { id: Date.now(), weight: 0, reps: 0, done: false },
      ],
    }));
  }
  function deleteSet(workoutExercise: WorkoutExercise, workoutSet: WorkoutSet) {
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      sets: exerciseToChange.sets.filter((set) => set.id !== workoutSet.id),
    }));
  }
  function updateExercise(
    id: number,
    func: (exerciseToChange: WorkoutExercise) => WorkoutExercise,
  ) {
    const newExerciseList: WorkoutExercise[] = exerciseList.map((exercise) =>
      exercise.id === id ? func(exercise) : exercise,
    );
    onExerciseListChange(newExerciseList);
  }

  return !isOpen ? (
    <div>
      <MenuButton name="Vissza" onClick={onClick}></MenuButton>
      <h2>Feladatok:</h2>
      {exerciseList.length === 0 ? (
        <p>Még nincs feladat kiválasztva.</p>
      ) : (
        <ul>
          {exerciseList.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              onDelete={deleteSet}
              onAdd={addSet}
              workoutExercise={exercise}
              onSetChange={updateSet}
            ></ExerciseCard>
          ))}
        </ul>
      )}
      <MenuButton
        name="Új feladat"
        onClick={() => setIsOpen(true)}
      ></MenuButton>
      <Timer startTime={startTime}></Timer>
      <button onClick={() => setIsDialogOpen(true)}>Edzés befejezése</button>
      {isDialogOpen && <ConfirmDialog text="Biztosan befejezed az edzést?" onConfirm={() => {setIsDialogOpen(false);onFinishWorkout()}} onCancel={() => setIsDialogOpen(false)}></ConfirmDialog>}
    </div>
  ) : (
    <div>
      <ExercisePicker
        exercises={exerciseLibrary}
        onClose={() => setIsOpen(false)}
        onAdd={addExercise}
      ></ExercisePicker>
    </div>
  );
}
