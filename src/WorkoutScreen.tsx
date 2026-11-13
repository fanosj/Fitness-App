import { useState } from "preact/hooks";
import { ExerciseCard } from "./ExerciseCard";
import { MenuButton } from "./MenuButton";
import type { Exercise, WorkoutExercise, WorkoutSet } from "./models";
import { ExercisePicker } from "./ExercisePicker";
import { Timer } from "./Timer";
import { ConfirmDialog } from "./ConfirmDialog";
import "./WorkoutScreen.css";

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

  function deleteExercise(workoutExercise : WorkoutExercise) {
    return onExerciseListChange( exerciseList.filter(item => item.id !== workoutExercise.id))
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
    <div className="screen workout-screen">
      <header className="screen-header">
        <MenuButton variant="back" icon="arrow_back" name="Vissza" onClick={onClick}></MenuButton>
        <h1 className="screen-header__title">Edzés</h1>
        <button className="workout-screen__finish" onClick={() => setIsDialogOpen(true)}>Befejezés</button>
      </header>
      <div className="workout-screen__stats">
        <span className="icon" aria-hidden="true">timer</span>
        <span className="workout-screen__stats-label">Időtartam</span>
        <Timer startTime={startTime}></Timer>
      </div>
      <h2 className="section-title">Feladatok</h2>
      {exerciseList.length === 0 ? (
        <div className="empty-state">
          <span className="icon" aria-hidden="true">fitness_center</span>
          <p>Még nincs feladat kiválasztva.</p>
        </div>
      ) : (
        <ul className="workout-screen__list">
          {exerciseList.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              onDelete={deleteSet}
              onAdd={addSet}
              workoutExercise={exercise}
              onSetChange={updateSet}
              onRemoveExercise={deleteExercise}
            ></ExerciseCard>
          ))}
        </ul>
      )}
      <div className="workout-screen__add">
        <MenuButton
          icon="add"
          variant="primary"
          name="Új feladat"
          onClick={() => setIsOpen(true)}
        ></MenuButton>
      </div>
      {isDialogOpen && <ConfirmDialog text="Biztosan befejezed az edzést?" onConfirm={() => {setIsDialogOpen(false);onFinishWorkout()}} onCancel={() => setIsDialogOpen(false)}></ConfirmDialog>}
    </div>
  ) : (
    <div>
      <ExercisePicker
        exercises={exerciseLibrary}
        onClose={() => setIsOpen(false)}
        onSelect={addExercise}
      ></ExercisePicker>
    </div>
  );
}
