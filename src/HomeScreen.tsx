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
        <div className = "screen home-screen">
            <header className="screen-header">
                <h1 className="screen-header__title home-screen__logo">
                    <span className="icon" aria-hidden="true">fitness_center</span>
                    Fitness
                </h1>
                <ProfileButton onClick={onProfile}></ProfileButton>
            </header>
            <h2 className="section-title">Gyors kezdés</h2>
            <div className="home-screen__actions">
                <MenuButton icon="add" variant="primary" name="Edzés indítása" onClick={onWorkout}></MenuButton>
                <MenuButton icon="bar_chart" name="Statisztika" onClick={onStats}></MenuButton>
            </div>
            {startTime !== null && <WorkoutDataPanel onBackToWorkout={onWorkout} onDiscardWorkout = {onDiscardWorkout} startTime={startTime}></WorkoutDataPanel>}
        </div>
    )
}
