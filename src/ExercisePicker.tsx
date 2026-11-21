import { MenuButton } from "./MenuButton";
import { Exercise, LibraryStatus } from "./models";
import "./ExercisePicker.css";
import { useState } from "preact/hooks";
import { MusclePicker } from "./MusclePicker";
import { includesOne } from "./helperFunctions";

export function ExercisePicker({
  exercises,
  onClose,
  onSelect,
  title = "",
  status
}: {
  exercises: Exercise[];
  onClose: () => void;
  onSelect: (exercise: Exercise) => void;
  title?: string
  status : LibraryStatus
}) {
  const [search,setSearch] = useState<string>("")
  const [isMusclePickerOpen,setIsMusclePickerOpen] = useState<boolean>(false)
  const [group,setGroup] = useState<string[]>([])
  const viableExercises = group.length > 0 ? exercises.filter((exercise => exercise.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()) && includesOne(exercise.muscleGroups, group))) :
  exercises.filter((exercise => exercise.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())))
  const muscleList = [...new Set(exercises.flatMap(exercise => exercise.muscleGroups))]

  function changeMusclePicked (muscle : string) {
    if(group.includes(muscle)) {
      setGroup(group.filter(g => g !== muscle))
    }   
    else {
      setGroup([...group, muscle])
    }
  }

  function toggleMusclePicker() {
    setIsMusclePickerOpen(!isMusclePickerOpen)
  }

  return ( 
    <div className="screen">
      <header className="screen-header">
        <MenuButton variant="back" icon="arrow_back" name="Back" onClick={onClose}></MenuButton>
        <h1 className="screen-header__title">{title}</h1>
      </header>
      <div className="picker-toolbar">
        <label className="picker-search">
          <span className="icon" aria-hidden="true">search</span>
          <input className="picker-search__input" placeholder = "Search exercises" onInput={(e) => setSearch(e.currentTarget.value)} value = {search}></input>
        </label>
        <button className="picker-filter" onClick={toggleMusclePicker}>
          <span className="icon" aria-hidden="true">filter_list</span>
          Muscle group
        </button>
      </div>
      {status === "error" && (
        <p className="picker-notice picker-notice--error" role="alert">
          <span className="icon" aria-hidden="true">warning</span>
          Couldn't load the exercise list, showing the default exercises
        </p>
      )}
      {status === "loading" && (
        <p className="picker-notice" role="status">
          <span className="icon picker-notice__spinner" aria-hidden="true">progress_activity</span>
          Loading exercises...
        </p>
      )}
      {viableExercises.length !== 0 ?
        <ul className="picker-list">
          {viableExercises.map((exercise) => (
            <li key={exercise.id}>
              <button className="picker-item" onClick={() => onSelect(exercise)}>
                <span className="icon picker-item__avatar" aria-hidden="true">fitness_center</span>
                <span className="picker-item__name">{exercise.name}</span>
                <span className="icon picker-item__add" aria-hidden="true">add</span>
              </button>
            </li>
          ))}
        </ul>
        : <p>There are no exercises with those specifications</p>
      }
      {isMusclePickerOpen && <MusclePicker onBack={toggleMusclePicker} muscleList={muscleList} selectedMuscles={group} onChangeList={changeMusclePicked} ></MusclePicker>}
    </div>
  );
}
