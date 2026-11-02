import { MenuButton } from "./MenuButton";
import "./HomeScreen.css"
import { ProfileButton } from "./ProfileButton";
export function HomeScreen() {
    return (
        <div className = "home-screen">
            <ProfileButton></ProfileButton>
            <MenuButton name="Edzés indítása"></MenuButton>
            <MenuButton name="Statisztika"></MenuButton>
        </div>
    )
}