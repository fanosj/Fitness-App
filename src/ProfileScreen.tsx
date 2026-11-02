import { MenuButton } from "./MenuButton";

export function ProfileScreen({onClick} : {onClick : () => void}){
    return (
        <div>
            <MenuButton name = "Vissza" onClick={onClick}></MenuButton>
        </div>
    )
}