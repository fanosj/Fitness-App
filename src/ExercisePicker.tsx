import { MenuButton } from "./MenuButton";
import { Exercise } from "./models";
import "./ExercisePicker.css";

export function ExercisePicker({
  exercises,
  onClose,
  onAdd,
}: {
  exercises: Exercise[];
  onClose: () => void;
  onAdd: (exercise: Exercise) => void;
}) {
  return (
    <div className="screen">
      <header className="screen-header">
        <MenuButton variant="back" icon="arrow_back" name="Vissza" onClick={onClose}></MenuButton>
        <h1 className="screen-header__title">Gyakorlat hozzáadása</h1>
      </header>
      <ul className="picker-list">
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            <button className="picker-item" onClick={() => onAdd(exercise)}>
              <span className="icon picker-item__avatar" aria-hidden="true">fitness_center</span>
              <span className="picker-item__name">{exercise.name}</span>
              <span className="icon picker-item__add" aria-hidden="true">add</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
