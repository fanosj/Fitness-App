import { MenuButton } from "./MenuButton";

export function StatsScreen({onClick} : {onClick : () => void}){
    return (
        <MenuButton name = "Vissza" onClick={onClick}></MenuButton>
    )
}