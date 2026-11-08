import { useState } from "preact/hooks";
import { HomeScreen } from "./HomeScreen";
import { WorkoutScreen } from "./WorkoutScreen";
import { StatsScreen } from "./StatsScreen";
import { ProfileScreen } from "./ProfileScreen";
import { WorkoutExercise } from "./models";

type Screen = "home" | "workout" | "stats" | "profile"

export function App() {

	const [screen, setScreen] = useState<Screen>("home")
	const [exerciseList, setExerciseList] = useState<WorkoutExercise[]>([])
	const screens = {
		home: <HomeScreen onWorkout={() => setScreen("workout")} onStats={() => setScreen("stats")} onProfile={() => setScreen("profile")}></HomeScreen>,
		workout: <WorkoutScreen exerciseList={exerciseList} onExerciseListChange={setExerciseList} onClick={() => setScreen("home")}></WorkoutScreen>,
		stats: <StatsScreen onClick={() => setScreen("home")}></StatsScreen>,
		profile: <ProfileScreen onClick={() => setScreen("home")}></ProfileScreen>,
	};

	return (screens[screen]);
}