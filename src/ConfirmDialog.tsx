import "./ConfirmDialog.css";
/**
 * A ConfirmDialog segítségével lehet kérdést is feltenni a felhasználónak, amit kötelező megválaszolnia, vagy
 * információt közölni vele, amit fontos ha tud és csak akkor mehet tovább ha tudatában van ennek
 */
export function ConfirmDialog({
    /**A kiírandó szöveg */
  text,
    /**Mit kell tenni ha a felhasználó igennel válaszolt a kérdésre */
  onConfirm,
    /**Mit kell tenni ha a felhasználó nemmel válaszolt a kérdésre */
  onCancel,
   /**Alapjáraton false, de beállítható true-ra ekkor ugye csak közli a felhasználóval az adott információt */
  isAlert = false
}: {
  text: string;
  onConfirm : () => void;
  onCancel : () => void;
  isAlert? : boolean
}) {
    /**Mivel a figyelmeztetésnél, csak becsukni szeretnénk az ablakot, így az onClose-t tartjuk meg majd, megváltoztatjuk
     * Ok-ra a gomb tartalmát hogy értelmesebb legyen
     */
    const decisionText = isAlert ? "OK" : "No"
    return (
        //hogy akkor is bezárja az ablakot ha a háttérre kattintunk(kényelmi dolog, meg menő)
        <div className="confirm-dialog" onClick={(e) => {if(e.currentTarget === e.target)onCancel()}}>
            <div className="confirm-dialog__box">
                <p className="confirm-dialog__text">{text}</p>
                <div className="confirm-dialog__actions">
                    <button className="confirm-dialog__cancel" onClick={onCancel}>{decisionText}</button>
                    {!isAlert && <button className="confirm-dialog__confirm" onClick={onConfirm}>Yes</button>}
                </div>
            </div>
        </div>
    )
}
