import "./ConfirmDialog.css";

export function ConfirmDialog({
  text,
  onConfirm,
  onCancel,
  isAlert = false
}: {
  text: string;
  onConfirm : () => void;
  onCancel : () => void;
  isAlert? : boolean
}) {
    const decisionText = isAlert ? "OK" : "No"
    return (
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
