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
      ?.sets.filter(set => set.done)
      .map(set => set.weight)
      if (found !== undefined && found.length > 0) {
        return {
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
export function bmiType( bmi : number) : string {
  if(bmi === 0) return ""
  if(bmi < 18.5) return "underweight"
  if(bmi < 25.0) return "normal"
  if(bmi < 30.0) return "overweight"
  else return "obese"
 }
