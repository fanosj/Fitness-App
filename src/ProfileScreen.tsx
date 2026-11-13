import { MenuButton } from "./MenuButton";

export function ProfileScreen({onClick} : {onClick : () => void}){
    return (
        <div className="screen">
            <header className="screen-header">
                <MenuButton variant="back" icon="arrow_back" name = "Vissza" onClick={onClick}></MenuButton>
                <h1 className="screen-header__title">Profil</h1>
            </header>
            <div className="empty-state">
                <span className="icon" aria-hidden="true">person</span>
                <p>Hamarosan…</p>
            </div>
        </div>
    )
}
