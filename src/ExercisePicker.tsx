import { MenuButton } from "./MenuButton";
import { Exercise } from "./models";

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
    <div>
      <MenuButton name="Vissza" onClick={onClose}></MenuButton>
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            {" "}
            <button onClick={() => onAdd(exercise)}>{exercise.name}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
