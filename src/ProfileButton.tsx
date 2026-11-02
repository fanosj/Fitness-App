import "./ProfileButton.css"

export function ProfileButton({onClick} : {onClick : () => void}){
    return (
        <button aria-label = "Profil" className ="profile-button" onClick={onClick}></button>
    )
}