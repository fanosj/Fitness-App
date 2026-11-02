import { MenuButton } from "./MenuButton";
import "./HomeScreen.css"
import { ProfileButton } from "./ProfileButton";
export function HomeScreen({onWorkout, onStats, onProfile} : 
    {
        onWorkout : () => void; 
        onStats : () => void;
        onProfile :() => void;
    }) {
    return (
        <div className = "home-screen">
            <ProfileButton onClick={onProfile}></ProfileButton>
            <MenuButton name="Edzés indítása" onClick={onWorkout}></MenuButton>
            <MenuButton name="Statisztika" onClick={onStats}></MenuButton>
        </div>
    )
}