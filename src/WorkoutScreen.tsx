import { MenuButton } from "./MenuButton";

export function WorkoutScreen({onClick} : {onClick : () => void}) {
    return (
        <MenuButton name = "Vissza" onClick={onClick}></MenuButton>
    )
}