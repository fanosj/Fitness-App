import { MenuButton } from "./MenuButton";
import { Exercise } from "./models";
import "./ExercisePicker.css";
import { useState } from "preact/hooks";
import { MusclePicker } from "./MusclePicker";
import { includesOne } from "./helperFunctions";

export function ExercisePicker({
  exercises,
  onClose,
  onSelect,
}: {
  exercises: Exercise[];
  onClose: () => void;
  onSelect: (exercise: Exercise) => void;
}) {
  const [search,setSearch] = useState<string>("")
  const [isOpen,setIsOpen] = useState<boolean>(false)
  const [group,setGroup] = useState<string[]>([])
  const viableExercises = group.length > 0 ? exercises.filter((exercise => exercise.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()) && includesOne(exercise.muscleGroups, group))) :
  exercises.filter((exercise => exercise.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())))
  const muscleList = [...new Set(exercises.flatMap(exercises => exercises.muscleGroups))]

  function changeMusclePicked (muscle : string) {
    if(group.includes(muscle)) {
      setGroup(group.filter(g => g !== muscle))
    }   
    else {
      setGroup([...group, muscle])
    }
  }

  function onBack() {
    setIsOpen(!isOpen)
  }

  return ( 
    <div className="screen">
      <header className="screen-header">
        <MenuButton variant="back" icon="arrow_back" name="Vissza" onClick={onClose}></MenuButton>
        <h1 className="screen-header__title">Gyakorlat hozzáadása</h1>
      </header>
      <div className="picker-toolbar">
        <label className="picker-search">
          <span className="icon" aria-hidden="true">search</span>
          <input className="picker-search__input" placeholder = "search for an exercise" onInput={(e) => setSearch(e.currentTarget.value)} value = {search}></input>
        </label>
        <button className="picker-filter" onClick={() =>{setIsOpen(!isOpen)}}>
          <span className="icon" aria-hidden="true">filter_list</span>
          Pick musclegroup
        </button>
      </div>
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
      {isOpen && <MusclePicker onBack={onBack} muscleList={muscleList} selectedMuscles={group} onChangeList={changeMusclePicked} ></MusclePicker>}
    </div>
  );
}
