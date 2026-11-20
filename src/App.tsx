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

type Screen = "home" | "workout" | "stats" | "profile";

export function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [startTime, setStartTime] = useLocalStorage<number | null>(
    "startTime",
    null,
  );
  const [exerciseList, setExerciseList] = useLocalStorage<WorkoutExercise[]>(
    "exerciseList",
    [],
  );
  const [workoutList, setWorkoutList] = useLocalStorage<Workout[]>(
    "workoutList",
    [],
  );
  const [restEndTime, setRestEndTime] = useState<number>(0);
  const { exerciseLibrary, status } = useExercises();
  useRestAlarm(restEndTime);

  function discardWorkout() {
    setStartTime(null);
    setExerciseList([]);
    setRestEndTime(0);
  }
  function finishWorkout() {
    if (startTime === null) return;
    setWorkoutList([
      ...workoutList,
      {
        id: Date.now(),
        workoutExercises: exerciseList,
        duration: duration(startTime, Date.now()),
        start: startTime,
      },
    ]);
    setExerciseList([]);
    setStartTime(null);
    setScreen("home");
    setRestEndTime(0);
  }
  const screens = {
    home: (
      <HomeScreen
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
        status = {status}
      ></StatsScreen>
    ),
    profile: <ProfileScreen onBack={() => setScreen("home")}></ProfileScreen>,
  };

  return screens[screen];
}
