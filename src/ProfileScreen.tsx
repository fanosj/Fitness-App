import { MenuButton } from "./MenuButton";
import { useLocalStorage } from "./useLocalStorage";
import { bmiType } from "./helperFunctions";
import "./ProfileScreen.css";

/**A profil menü logikája, itt lehet beállítani a testmagasságot és testtömeget, valamint van egy élőben változó
 * bmi kalkulátor, ami megadja, hogy az adott bmi milyen kategóriába esik
 */
export function ProfileScreen({ /**Visszalépés függvény */onBack }: { onBack: () => void }) {
    /**A testtömeg */
  const [bodyWeight, setBodyWeight] = useLocalStorage("bodyweight", 0);
  /**A testmagasság */
  const [height, setHeight] = useLocalStorage("height", 0);
  /**bmi */
  const bmi = height !== 0 ? bodyWeight / Math.pow(height / 100, 2) : 0;
  return (
    <div className="screen">
      <header className="screen-header">
        <MenuButton
          variant="back"
          icon="arrow_back"
          name="Back"
          onClick={onBack}
        ></MenuButton>
        <h1 className="screen-header__title">Profile</h1>
      </header>
      <div className="profile-hero">
        <span className="icon profile-hero__avatar" aria-hidden="true">
          person
        </span>
      </div>
      <h2 className="section-title">Body measurements</h2>
      <div className="profile-fields">
        <label className="profile-field">
          <span className="icon profile-field__icon" aria-hidden="true">
            monitor_weight
          </span>
          <span className="profile-field__label">Body weight</span>
          <input
            className="profile-field__input"
            type="number"
            onInput={(e) => setBodyWeight(Number(e.currentTarget.value))}
            value={bodyWeight}
          ></input>
          <span className="profile-field__unit">kg</span>
        </label>
        <label className="profile-field">
          <span className="icon profile-field__icon" aria-hidden="true">
            height
          </span>
          <span className="profile-field__label">Height</span>
          <input
            className="profile-field__input"
            type="number"
            onInput={(e) => setHeight(Number(e.currentTarget.value))}
            value={height}
          ></input>
          <span className="profile-field__unit">cm</span>
        </label>
      </div>
      <h2 className="section-title">Body mass index</h2>
      <div className="profile-bmi">
        <p className="profile-bmi__value">BMI : {bmi.toFixed(1)}</p>
        <p className="profile-bmi__type">{bmiType(bmi)}</p>
      </div>
    </div>
  );
}
