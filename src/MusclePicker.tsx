import "./MusclePicker.css";

export function MusclePicker({
  muscleList,
  onChangeList,
  onBack,
  selectedMuscles,
}: {
  muscleList: string[];
  onChangeList: (muscle: string) => void;
  onBack : () => void
  selectedMuscles : string[]
}) {
  return (
    <div className="muscle-picker">
      <div className="muscle-picker__sheet">
        <div className="muscle-picker__header">
          <h2 className="muscle-picker__title">Izomcsoportok</h2>
          <button className="muscle-picker__done" onClick={onBack}>Vissza</button>
        </div>
        <div className="muscle-picker__chips">
          {muscleList.map((muscle, index) => (
            <button className={selectedMuscles.includes(muscle) ? "muscle-picker__chip muscle-picker__chip--active" : "muscle-picker__chip"} key={index} onClick={() => onChangeList(muscle)}>
              {muscle}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
