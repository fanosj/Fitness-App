import { MenuButton } from "./MenuButton";
import "./HomeScreen.css"
import { ProfileButton } from "./ProfileButton";
import { WorkoutDataPanel } from "./WorkoutDataPanel";

/**
 * Ez a főmenü, innen tudunk az egyik menüből a másikba lépkedni
 */
export function HomeScreen({onWorkout, onStats, onProfile, startTime, onDiscardWorkout} :
    {
        /**Edzés menü esetén */
        onWorkout : () => void;
        /**Statisztika menü esetén */
        onStats : () => void;
        /**Profil menü esetén */
        onProfile :() => void;
        /**Az edzés kezdete */
        startTime : number | null;
        /**Edzés elvetése esetén */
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
            <h2 className="section-title">Quick start</h2>
            <div className="home-screen__actions">
                <MenuButton icon="add" variant="primary" name="Start workout" onClick={onWorkout}></MenuButton>
                <MenuButton icon="bar_chart" name="Statistics" onClick={onStats}></MenuButton>
            </div>
            {
            //ha jelenleg tart edzés, megjeleníti ezt a panel-t hogy így is visszajuthassunk az edzésre
            startTime !== null && <WorkoutDataPanel onBackToWorkout={onWorkout} onDiscardWorkout = {onDiscardWorkout} startTime={startTime}></WorkoutDataPanel>}
        </div>
    )
}
