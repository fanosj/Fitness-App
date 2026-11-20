import { MenuButton } from "./MenuButton";
import { useLocalStorage } from "./useLocalStorage";
import { bmiType } from "./helperFunctions";
import "./ProfileScreen.css";

export function ProfileScreen({onClick} : {onClick : () => void}){
    const [bodyWeight, setBodyWeight] = useLocalStorage("bodyweight", 0)
    const [height, setHeight] = useLocalStorage("height", 0)
    const BMI = height !== 0 ? (bodyWeight / Math.pow((height/100),2)) : 0
    return (
        <div className="screen">
            <header className="screen-header">
                <MenuButton variant="back" icon="arrow_back" name = "Vissza" onClick={onClick}></MenuButton>
                <h1 className="screen-header__title">Profil</h1>
            </header>
            <div className="profile-hero">
                <span className="icon profile-hero__avatar" aria-hidden="true">person</span>
            </div>
            <h2 className="section-title">Testadatok</h2>
            <div className="profile-fields">
                <label className="profile-field">
                    <span className="icon profile-field__icon" aria-hidden="true">monitor_weight</span>
                    <span className="profile-field__label">Testtömeg</span>
                    <input className="profile-field__input" type = "number" onInput={(e) => setBodyWeight(Number(e.currentTarget.value))} value = {bodyWeight}></input>
                    <span className="profile-field__unit">kg</span>
                </label>
                <label className="profile-field">
                    <span className="icon profile-field__icon" aria-hidden="true">height</span>
                    <span className="profile-field__label">Magasság</span>
                    <input className="profile-field__input" type = "number" onInput={(e) => setHeight(Number(e.currentTarget.value))} value = {height}></input>
                    <span className="profile-field__unit">cm</span>
                </label>
            </div>
            <h2 className="section-title">Testtömegindex</h2>
            <div className="profile-bmi">
                <p className="profile-bmi__value">BMI : {BMI.toFixed(1)}</p>
                <p className="profile-bmi__type">{bmiType(BMI)}</p>
            </div>
        </div>
    )
}
