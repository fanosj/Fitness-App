import { useState } from "preact/hooks";
import { HomeScreen } from "./HomeScreen";
import { WorkoutScreen } from "./WorkoutScreen";
import { StatsScreen } from "./StatsScreen";
import { ProfileScreen } from "./ProfileScreen";
import { Workout, WorkoutExercise } from "./models";
import { duration } from "./helperFunctions";
import { useLocalStorage } from "./useLocalStorage";
import { useExercises } from "./useExercises";
import { useRestAlarm } from "./useRestAlarm";
/**
 * ebben a típusban vannak tárolva a megjelenítendő képernyő lehetőségei
 */
type Screen = "home" | "workout" | "stats" | "profile";

/**
 * Az App-on keresztül fut az egész applikáció, ezt adja át a render is az index.tsx-ben
 * Itt tárolódik a megjelenítendő képernyő, az edzés kezdete(ha éppen van egy), maga az edzés
 * a hozzá tartozó adatokkal, az eddigi edzések, és az edzések könyvtára is, valamint a pihenő
 * időzítő lejárásának ideje is.
 * Ezen keresztül lépkedünk a különböző részein az appnak, mint az edzés vagy statisztika vagy a profil
 */
export function App() {
  /**A jelenleg megjelenített képernyő */
  const [screen, setScreen] = useState<Screen>("home");
  /**A jelenleg futó edzés kezdeti ideje, ha nincs edzés akkor null */
  const [startTime, setStartTime] = useLocalStorage<number | null>(
    "startTime",
    null,
  );
  /**A jelenleg futó edzés feladatai */
  const [exerciseList, setExerciseList] = useLocalStorage<WorkoutExercise[]>(
    "exerciseList",
    [],
  );
  /**Az eddigi elmentett edzések  */
  const [workoutList, setWorkoutList] = useLocalStorage<Workout[]>(
    "workoutList",
    [],
  );
  /**Az időzítő lejárásának ideje ms-ben, ha 0 akkor nincs pihenő */
  const [restEndTime, setRestEndTime] = useState<number>(0);
  /**A feladatok könyvtára, amiben benne vannak az elérhető feladatok */
  const { exerciseLibrary, status } = useExercises();
  /**ennek a segítségével szólal majd meg az időzítő*/
  useRestAlarm(restEndTime);

  //Ha eldobjuk az edzést akkor mindent visszaállítunk az alaphelyzetbe
  function discardWorkout() {
    setStartTime(null);
    setExerciseList([]);
    setRestEndTime(0);
  }

  function finishWorkout() {
    if (startTime === null) return;
    //beillesztjük az eddigi edzésekhez az újat
    setWorkoutList([
      ...workoutList,
      {
        id: Date.now(),
        workoutExercises: exerciseList,
        duration: duration(startTime, Date.now()),
        start: startTime,
      },
    ]);
    //alaphelyzetbe állítás + homescreen-re megyünk
    setExerciseList([]);
    setStartTime(null);
    setScreen("home");
    setRestEndTime(0);
  }

  /**A képernyők alaphelyzetét, itt hozzuk létre, ebből a tömbből kerül ki majd a visszaadandó elem*/
  const screens = {
    home: (
      <HomeScreen
      //itt indul el az edzés ha még nincs
        onWorkout={() => {
          setScreen("workout");
          if (startTime === null) setStartTime(Date.now());
        }}
        onStats={() => setScreen("stats")}
        onProfile={() => setScreen("profile")}
        startTime={startTime}
        onDiscardWorkout={discardWorkout}
      ></HomeScreen>
    ),
    workout: (
      <WorkoutScreen
        exerciseList={exerciseList}
        onExerciseListChange={setExerciseList}
        onBack={() => setScreen("home")}
        startTime={startTime}
        onFinishWorkout={finishWorkout}
        exerciseLibrary={exerciseLibrary}
        restEndTime={restEndTime}
        onRestEndTimeChange={setRestEndTime}
        status={status}
      ></WorkoutScreen>
    ),
    stats: (
      <StatsScreen
        workoutList={workoutList}
        onBack={() => setScreen("home")}
        exercises={exerciseLibrary}
        status={status}
      ></StatsScreen>
    ),
    profile: <ProfileScreen onBack={() => setScreen("home")}></ProfileScreen>,
  };

  return screens[screen];
}
