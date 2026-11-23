import "./MusclePicker.css";

/**
 * Ez a komponens felel külön az izmok kiválasztása menüért
 */
export function MusclePicker({
  /**Az izmok listája */
  muscleList,
  /**A kiválasztott izmot hozzáadja vagy elveszi ezzel a függvénnyel */
  onChangeList,
  /**A visszalépés ezzel történik */
  onBack,
  /**A jelenleg kiválasztott izmok listája */
  selectedMuscles,
}: {
  muscleList: string[];
  onChangeList: (muscle: string) => void;
  onBack: () => void;
  selectedMuscles: string[];
}) {
  return (
    <div className="muscle-picker">
      <div className="muscle-picker__sheet">
        <div className="muscle-picker__header">
          <h2 className="muscle-picker__title">Muscle groups</h2>
          <button className="muscle-picker__done" onClick={onBack}>
            Done
          </button>
        </div>
        <div className="muscle-picker__chips">
          {muscleList.map((muscle) => (
            //feltételes css osztály attól függően ki van e választva az adott izom vagy sem
            <button
              className={
                selectedMuscles.includes(muscle)
                  ? "muscle-picker__chip muscle-picker__chip--active"
                  : "muscle-picker__chip"
              }
              key={muscle}
              onClick={() => onChangeList(muscle)}
            >
              {muscle}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
