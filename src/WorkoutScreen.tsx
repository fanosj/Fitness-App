import { useState } from "preact/hooks";
import { ExerciseCard } from "./ExerciseCard";
import { MenuButton } from "./MenuButton";
import type { Exercise, LibraryStatus, WorkoutExercise, WorkoutSet } from "./models";
import { ExercisePicker } from "./ExercisePicker";
import { Timer } from "./Timer";
import { ConfirmDialog } from "./ConfirmDialog";
import "./WorkoutScreen.css";

//szépség kedvéért inkább egy külön függvény csinál üres sorozatokat
function createEmptySet(): WorkoutSet {
  return { id: Date.now(), weight: 0, reps: 0, done: false };
}

/**
 * Az edzések menüje, itt kezdődik el az edzés, feladatokat lehet hozzáadni az edzéshez, a feladatokat törölni, 
 * egyes sorozatok változtatni, súlyt/ismétlést , pihenési idő itt állítható be, és itt is látszik az edzéseket
 * is itt lehet elmenteni
 */
export function WorkoutScreen({
  /**Visszalépés esetén a főmenübe */
  onBack,
  /**A jelenlegi edzéshez tartozó feladatok*/
  exerciseList,
  /**Ha változik bármi a feladatokban vagy sorozatokban, ezzel mentjük el az új listát*/
  onExerciseListChange,
  /**Edzés kezdeti ideje */
  startTime,
  /**Az edzés mentéséhez szükséges függvény */
  onFinishWorkout,
  /**A feladatok library-je */
  exerciseLibrary,
  /**Az elindított pihenőidő lejárásának az ideje */
  restEndTime,
  /**A pihenőidő beállítása */
  onRestEndTimeChange,
  /**api kérés státusza */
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
  /**nyitva van-e a feladatválasztó menü */
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  /**éppen van-e ConfirmDialog nyitva */
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  /**Előre megírt szövegek a bizonyos edzés befejezésével kapcsolatos problémákhoz */
  const texts = {
  valid: "Are you sure you want to finish this workout?",
  empty: "You cannot finish a workout without exercises",
  unfinished: "You have unfinished sets, finish or delete them",
  nosets: "One or more exercises have 0 sets recorded in them, delete it or add one",
  notvalid: "One or more sets have an invalid input for weight or reps, fix them before finishing"
  };
  /**Itt számolódik ki melyik text-et kell megjeleníteni a jelenlegi helyzetben */
  const currentText = 
    //ha van olyan feladat aminek nincs kész sorozata
    exerciseList.some((exercise) => exercise.sets.some((set) => (!set.done))) ? "unfinished"
    //ha üres az edzés lista
    : exerciseList.length === 0 ? "empty"
    //ha van olyan feladat amihez nem tartozik sorozat
    : exerciseList.some(exercise => exercise.sets.length === 0) ? "nosets"
    //ha van olyan sorozat amiben vagy 0-nál kisebb a súly vagy olyan ismétlésszám ami kisebb vagy
    //egyenlő mint 0
    : exerciseList.some((exercise) => exercise.sets.some((set) => (set.weight < 0 || set.reps <= 0))) ? "notvalid"
    //nincs semmi hiba
    : "valid";

  function addExercise(exercise: Exercise) {
    //üres WorkoutExercise létrehozása
    const newWorkoutExercise: WorkoutExercise = {
      id: Date.now(),
      exercise: exercise,
      sets: [createEmptySet()],
      restTime: 0,
    };
    //létrehozunk egy újat amiben szerepel a régi + az új
    const newExerciseList = [...exerciseList, newWorkoutExercise];
    onExerciseListChange(newExerciseList);
    setIsPickerOpen(false);
  }

  function deleteExercise(workoutExercise: WorkoutExercise) {
    onExerciseListChange(
      //filterrel töröljük az adott WorkoutExercise-ot id alapján
      exerciseList.filter((item) => item.id !== workoutExercise.id),
    );
  }

  function updateSet(workoutExercise: WorkoutExercise, workoutSet: WorkoutSet) {
    //itt történik egy külön ellenőrzés, hogy a Set-en belül megváltozott-e a Done, és megváltozott valamint
    //false-ból true lett, és a restTime az nem 0, azaz be van állítva valami, akkor meghívjuk az onRestEndTimeChange-et
    //így elindítjuk a pihenőidőt
    const oldDone = workoutExercise.sets.find(
      (set) => set.id === workoutSet.id,
    )?.done;
    if (!oldDone && workoutSet.done && workoutExercise.restTime !== 0)
      onRestEndTimeChange(Date.now() + workoutExercise.restTime);
    //itt teljesen kicseréljük a megváltozott WorkoutSet-eket, így friss adat jelenik meg
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      sets: exerciseToChange.sets.map((set) =>
        set.id === workoutSet.id ? workoutSet : set,
      ),
    }));
  }
  function addSet(workoutExercise: WorkoutExercise) {
    //minden marad, csak a megfelelőhöz hozzáadunk egy üres WorkoutSet-et
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      sets: [...exerciseToChange.sets, createEmptySet()],
    }));
  }
  function deleteSet(workoutExercise: WorkoutExercise, workoutSet: WorkoutSet) {
    //itt filterrel annyit csinálunk, hogy az adott WorkoutSet-et kivesszük az WorkoutExercise-ból
    updateExercise(workoutExercise.id, (exerciseToChange) => ({
      ...exerciseToChange,
      sets: exerciseToChange.sets.filter((set) => set.id !== workoutSet.id),
    }));
  }

  // ez a függvény az alapja a WorkoutExercise-al kapcsolatos változtatásoknak
  function updateExercise(
    id: number,
    func: (exerciseToChange: WorkoutExercise) => WorkoutExercise,
  ) {
    //létrehozunk egy új Listát amiben minden elem vagy a régi lesz, vagy ha megegyezik a megadott id-vel
    //akkor az általunk megadott függvény alapján változott verziója az adott elemnek
    const newExerciseList: WorkoutExercise[] = exerciseList.map((exercise) =>
      exercise.id === id ? func(exercise) : exercise,
    );
    onExerciseListChange(newExerciseList);
  }

  function updateRestTime(workoutExercise: WorkoutExercise, restTime: number) {
    //egyszerűen minden marad, csak a restTime-ot állítjuk át az újra a megfelelő feladatnál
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
