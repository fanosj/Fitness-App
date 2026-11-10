import "./ConfirmDialog.css";

export function ConfirmDialog({
  text,
  onConfirm,
  onCancel,
}: {
  text: string;
  onConfirm : () => void;
  onCancel : () => void;
}) {
    return (
        <div className="confirm-dialog">
            <div className="confirm-dialog__box">
                <p className="confirm-dialog__text">{text}</p>
                <div className="confirm-dialog__actions">
                    <button className="confirm-dialog__cancel" onClick={onCancel}>Nem</button>
                    <button className="confirm-dialog__confirm" onClick={onConfirm}>Igen</button>
                </div>
            </div>
        </div>
    )
}
