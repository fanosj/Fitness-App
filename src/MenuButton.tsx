import "./MenuButton.css"
export function MenuButton( {name} : {name : string} ) {
    return <button className = "menu-button">{name}</button>
}