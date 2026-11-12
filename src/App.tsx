import { useState } from "preact/hooks";
import { HomeScreen } from "./HomeScreen";
import { WorkoutScreen } from "./WorkoutScreen";
import { StatsScreen } from "./StatsScreen";
import { ProfileScreen } from "./ProfileScreen";
import { Workout, WorkoutExercise } from "./models";
import { duration } from "./helperFunctions";
import { useLocalStorage } from "./useLocalStorage";

type Screen = "home" | "workout" | "stats" | "profile";

export function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [startTime, setStartTime] = useLocalStorage<number | null>("startTime", null)
  const [exerciseList, setExerciseList] = useLocalStorage<WorkoutExercise[]>("exerciseList", [])
  const [workoutList, setWorkoutList] = useLocalStorage<Workout[]>("workoutList", [])

  function discardWorkout(){
    setStartTime(null);
    setExerciseList([]);
  }
  function finishWorkout() {
    if(startTime === null) return
    setWorkoutList([...workoutList, {id : Date.now(), workoutExercises : exerciseList, duration : duration(startTime, Date.now()), start : startTime}])
    setExerciseList([]);
    setStartTime(null);
    setScreen("home");
  }
  const screens = {
    home: (
      <HomeScreen
        onWorkout={() => {
          setScreen("workout");
          if(startTime === null) setStartTime(Date.now());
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
        onClick={() => setScreen("home")}
        startTime={startTime}
        onFinishWorkout={finishWorkout}
      ></WorkoutScreen>
    ),
    stats: <StatsScreen workoutList = {workoutList} onClick={() => setScreen("home")}></StatsScreen>,
    profile: <ProfileScreen onClick={() => setScreen("home")}></ProfileScreen>,
  };

  return screens[screen];
}
