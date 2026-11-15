import { useState } from "preact/hooks";
import { HomeScreen } from "./HomeScreen";
import { WorkoutScreen } from "./WorkoutScreen";
import { StatsScreen } from "./StatsScreen";
import { ProfileScreen } from "./ProfileScreen";
import { Workout, WorkoutExercise, Exercise } from "./models";
import { duration } from "./helperFunctions";
import { useLocalStorage } from "./useLocalStorage";
import { useExercises } from "./useExercise";
import { useRestTimer } from "./useRestTimer";

type Screen = "home" | "workout" | "stats" | "profile";

export function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [startTime, setStartTime] = useLocalStorage<number | null>("startTime", null)
  const [exerciseList, setExerciseList] = useLocalStorage<WorkoutExercise[]>("exerciseList", [])
  const [workoutList, setWorkoutList] = useLocalStorage<Workout[]>("workoutList", [])
  const [restTimer, setRestTimer] = useState<number >(0)
  const data = useExercises()
  const exerciseLibrary : Exercise[] = data.exerciseLibrary 
  const error : boolean = data.error
  const isLoading : boolean= data.isLoading
  useRestTimer(restTimer)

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
        exerciseLibrary={exerciseLibrary}
        setRestTime={setRestTimer}
        restTime={restTimer}
      ></WorkoutScreen>
    ),
    stats: <StatsScreen workoutList = {workoutList} onClick={() => setScreen("home")} exercises={exerciseLibrary}></StatsScreen>,
    profile: <ProfileScreen onClick={() => setScreen("home")}></ProfileScreen>,
  };

  return screens[screen];
}
