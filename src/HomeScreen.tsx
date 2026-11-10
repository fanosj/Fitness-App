import { MenuButton } from "./MenuButton";
import "./HomeScreen.css"
import { ProfileButton } from "./ProfileButton";
import { WorkoutDataPanel } from "./WorkoutDataPanel";
export function HomeScreen({onWorkout, onStats, onProfile, startTime, onDiscardWorkout} : 
    {
        onWorkout : () => void; 
        onStats : () => void;
        onProfile :() => void;
        startTime : number | null;
        onDiscardWorkout : () => void;
    }) {
    return (
        <div className = "home-screen">
            <ProfileButton onClick={onProfile}></ProfileButton>
            <MenuButton name="Edzés indítása" onClick={onWorkout}></MenuButton>
            <MenuButton name="Statisztika" onClick={onStats}></MenuButton>
            {startTime !== null && <WorkoutDataPanel onBackToWorkout={onWorkout} onDiscardWorkout = {onDiscardWorkout} startTime={startTime}></WorkoutDataPanel>}
        </div>
    )
}