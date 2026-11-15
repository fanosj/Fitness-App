import { Workout, Point } from "./models";

function numberPad(num: number) {
  return String(num).padStart(2, "0");
}

export function duration(startTime: number, endTime: number) {
  return endTime - startTime;
}

export function format(duration: number, showHour : boolean) {
  const time = duration / 1000;
  const hour = Math.floor(time / 3600);
  const minute = Math.floor((time / 60) % 60);
  const second = Math.floor(time % 60);
  if(showHour)return `${hour}:${numberPad(minute)}:${numberPad(second)}`;
  return `${numberPad(minute)}:${numberPad(second)}`
}
export function formatDuration(startTime: number, endTime: number, showHour : boolean) {
  const time = duration(startTime, endTime)
  return format(time, showHour)
}
export function getPointsForExercise(id: number, workoutList: Workout[]) :Point[] {
  return workoutList
    .map((workout) => {
      const found = workout.workoutExercises
        .find((workoutExercise) => workoutExercise.exercise.id === id)
        ?.sets.map((set) => set.weight);
      if (found !== undefined && found.length > 0) {
        return {
          id: Date.now(),
          date: workout.start,
          weight: Math.max(...found),
        };
      }
      return undefined;
    })
    .filter((point) => point !== undefined);
}
export function includesOne(list1 : string[], list2 : string[]) : boolean {
  const states : boolean[] =list1.map(item => list2.includes(item))
  return states.includes(true)
}
