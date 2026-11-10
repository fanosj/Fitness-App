import { useState } from "preact/hooks";
import { HomeScreen } from "./HomeScreen";
import { WorkoutScreen } from "./WorkoutScreen";
import { StatsScreen } from "./StatsScreen";
import { ProfileScreen } from "./ProfileScreen";
import { WorkoutExercise } from "./models";

type Screen = "home" | "workout" | "stats" | "profile";

export function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [exerciseList, setExerciseList] = useState<WorkoutExercise[]>([]);

  function discardWorkout(){
    setStartTime(null);
    setExerciseList([]);
  }
  function finishWorkout() {
    setStartTime(null);
    setExerciseList([]);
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
    stats: <StatsScreen onClick={() => setScreen("home")}></StatsScreen>,
    profile: <ProfileScreen onClick={() => setScreen("home")}></ProfileScreen>,
  };

  return screens[screen];
}
