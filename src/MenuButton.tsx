import "./MenuButton.css"
export function MenuButton( {name, onClick, icon, variant = "secondary"} : {
    name : string;
    onClick : () => void;
    icon? : string;
    variant? : "primary" | "secondary" | "back";
} ) {
    return (
        <button className = {`menu-button menu-button--${variant}`} onClick={onClick} aria-label={name}>
            {icon && <span className="icon" aria-hidden="true">{icon}</span>}
            <span className="menu-button__label">{name}</span>
        </button>
    )
}
