import { useState } from "preact/hooks";
import { ExerciseCard } from "./ExerciseCard";
import { MenuButton } from "./MenuButton";
import type { Exercise, LibraryStatus, WorkoutExercise, WorkoutSet } from "./models";
import { ExercisePicker } from "./ExercisePicker";
import { Timer } from "./Timer";
import { ConfirmDialog } from "./ConfirmDialog";
import "./WorkoutScreen.css";

function createEmptySet(): WorkoutSet {
  return { id: Date.now(), weight: 0, reps: 0, done: false };
}

export function WorkoutScreen({
  onBack,
  exerciseList,
  onExerciseListChange,
  startTime,
  onFinishWorkout,
  exerciseLibrary,
  restEndTime,
  onRestEndTimeChange,
  status
}: {
  onBack: () => void;
  exerciseList: WorkoutExercise[];
  onExerciseListChange: (workoutExercises: WorkoutExercise[]) => void;
  startTime: number | null;
  onFinishWorkout: () => void;
  exerciseLibrary: Exercise[];
  restEndTime: number;
  onRestEndTimeChange: (time: number) => void;
  status : LibraryStatus
}) {
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const texts = {
  valid: "Are you sure you want to finish this workout?",
  empty: "You cannot finish a workout without exercises",
  unfinished: "You have unfinished sets, finish or delete them",
  nosets: "One or more exercises have 0 sets recorded in them, delete is or add one",
  notvalid: "One or more sets have a nonvalid input for weight or reps, fix them before finishing"
  };
  const currentText = 
    exerciseList.some((exercise) => exercise.sets.some((set) => (!set.done))) ? "unfinished"
    : exerciseList.length === 0 ? "empty"
    : exerciseList.some(exercise => exercise.sets.length === 0) ? "nosets"
    : exerciseList.some((exercise) => exercise.sets.some((set) => (set.weight < 0 || set.reps <= 0))) ? "notvalid"
    : "valid";

  function addExercise(exercise: Exercise) {
    const newWorkoutExercise: WorkoutExercise = {
      id: Date.now(),
      exercise: exercise,
      sets: [createEmptySet()],
      restTime: 0,
    };
    const newExerciseList = [...exerciseList, newWorkoutExercise];
    onExerciseListChange(newExerciseList);
    setIsPickerOpen(false);
  }

  function deleteExercise(workoutExercise: WorkoutExercise) {
    onExerciseListChange(
      exerciseList.filter((item) => item.id !== workoutExercise.id),
    );
  }

  function updateSet(workoutExercise: WorkoutExercise, workoutSet: WorkoutSet) {
    const oldDone = workoutExercise.sets.find(
      (set) => set.id === workoutSet.id,
    )?.done;
    if (!oldDone && workoutSet.done && workoutExercise.restTime !== 0)
      onRestEndTimeChange(Date.now() + workoutExercise.restTime);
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
      sets: [...exerciseToChange.sets, createEmptySet()],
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
  function updateRestTime(workoutExercise: WorkoutExercise, restTime: number) {
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      restTime: restTime,
    }));
  }

  return !isPickerOpen ? (
    <div className="screen workout-screen">
      <header className="screen-header">
        <MenuButton
          variant="back"
          icon="arrow_back"
          name="Back"
          onClick={onBack}
        ></MenuButton>
        <h1 className="screen-header__title">Workout</h1>
        <button
          className="workout-screen__finish"
          onClick={() => {
            setIsDialogOpen(true);
          }}
        >
          Finish
        </button>
      </header>
      <div className="workout-screen__stats">
        <span className="icon" aria-hidden="true">
          timer
        </span>
        <span className="workout-screen__stats-label">Duration</span>
        <Timer showHour={true} startTime={startTime}></Timer>
      </div>
      <h2 className="section-title">Exercises</h2>
      {exerciseList.length === 0 ? (
        <div className="empty-state">
          <span className="icon" aria-hidden="true">
            fitness_center
          </span>
          <p>No exercises added yet.</p>
        </div>
      ) : (
        <ul className="workout-screen__list">
          {exerciseList.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              onDeleteSet={deleteSet}
              onAddSet={addSet}
              workoutExercise={exercise}
              onSetChange={updateSet}
              onRemoveExercise={deleteExercise}
              onSetRestTime={updateRestTime}
            ></ExerciseCard>
          ))}
        </ul>
      )}
      <div className="workout-screen__add">
        <MenuButton
          icon="add"
          variant="primary"
          name="Add exercise"
          onClick={() => setIsPickerOpen(true)}
        ></MenuButton>
      </div>
      <div className="rest-timer">
        <Timer showHour={false} startTime={restEndTime}></Timer>
        <button aria-label="Skip rest" onClick={() => onRestEndTimeChange(0)}>
          <span className="icon" aria-hidden="true">
            close
          </span>
        </button>
      </div>
      {isDialogOpen && (
        <ConfirmDialog
          text={texts[currentText]}
          onConfirm={() => {
            setIsDialogOpen(false);
            onFinishWorkout();
          }}
          onCancel={() =>setIsDialogOpen(false)}
          isAlert = {currentText !== "valid"}
        ></ConfirmDialog>
      )}
    </div>
  ) : (
    <div>
      <ExercisePicker
        exercises={exerciseLibrary}
        onClose={() => setIsPickerOpen(false)}
        onSelect={addExercise}
        title="Add exercise"
        status={status}
      ></ExercisePicker>
    </div>
  );
}
