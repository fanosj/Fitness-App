import { Workout, Point } from "./models";

/**
 * Kap egy számot majd ha az nincs 2 számjegyű beszúr annyi 0-t elé, hogy 2 hosszú legyen, majd stringként ezt visszaadja
 * az idő kiírásánál van erre szükség
 * @param num - formázandó szám 
 * @returns a formázott szám stringként
 */
function numberPad(num: number) {
  return String(num).padStart(2, "0");
}

/**
 * Két szám ebben az esetben idő különbsége ms-ben
 * @param startTime - idő ms-ben
 * @param endTime - idő ms-ben
 * @returns a két szám különbsége ms-ben
 */
export function duration(startTime: number, endTime: number) {
  return endTime - startTime;
}

/**
 *  egy formázott stringet készít, ami a showHour-tól függően órával vagy nélkül adja vissza az adott időt pl így: 00:00:00
 * @param duration - az időtartam ms-ben
 * @param showHour - mutasson-e órát is vagy sem
 * @returns az idő formázott stringként
 */
export function format(duration: number, showHour : boolean) {
  const time = duration / 1000;
  const hour = Math.floor(time / 3600);
  const minute = Math.floor((time / 60) % 60);
  const second = Math.floor(time % 60);
  if(showHour)return `${hour}:${numberPad(minute)}:${numberPad(second)}`;
  return `${numberPad(minute)}:${numberPad(second)}`
}

/**
 * a formatduration-nek a kiegészítése, hogy ne kelljen helyben kivonni egymásból a startTime-ot és endTime-ot
 * @param startTime - idő ms-ben
 * @param endTime - idő ms-ben
 * @param showHour - mutasson-e órát is vagy sem
 * @returns az idő formázott stringként
 */
export function formatDuration(startTime: number, endTime: number, showHour : boolean) {
  const time = duration(startTime, endTime)
  return format(time, showHour)
}

/**
 * A statisztikához szükséges segédfüggvény, ami megadja a pontokat amiket később ábrázolni kell majd
 * @param id - az adott Exercise id-ja amire keressük a pontokat
 * @param workoutList - az elvégzett Workout-ok listája
 * @returns pontok tömbjét adja vissza
 */
export function getPointsForExercise(id: number, workoutList: Workout[]) :Point[] {
  return workoutList
    .map((workout) => {
      const found = workout.workoutExercises
      //itt keressük ki hol egyezik meg a keresett feladat id-je egy feladattal ami benne van a listában
      .find((workoutExercise) => workoutExercise.exercise.id === id)
      //extra ellenőrzés hogy a set az kész-e bár nem lehetne olyan elmentve ami nincs kész
      ?.sets.filter(set => set.done)
      .map(set => set.weight)
      //itt megnézzük talált-e az adott feladathoz adatot, ha nem akkor undefined-at adunk vissza
      if (found !== undefined && found.length > 0) {
        return {
          date: workout.start,
          weight: Math.max(...found),
        };
      }
      return undefined;
    })
    //csak azokat adjuk vissza amik nem undefined-ak
    .filter((point) => point !== undefined);
}

/**
 * egy kis segédfüggvény, ami megnézi, hogy egy string listában lévő elem bármelyik tagja szerepel-e egy másik string listában
 * @param list1 - ennek a listának az elemeit ellenőrizzük
 * @param list2 - ez a lista az amiből szerepelnie kell a másiknak
 * @returns van-e legalább 1 elem ami szerepel benne
 */
export function includesOne(list1 : string[], list2 : string[]) : boolean {
  return list1.some(item => list2.includes(item))
}

/**
 * Kiválasztja, hogy az adott bmi melyik csoportba tartozik a hivatalos adatok alapján
 * @param bmi - a bmi ami ki lett számolva
 * @returns a megfelelő csoport
 */
export function bmiType( bmi : number) : string {
  if(bmi === 0) return ""
  if(bmi < 18.5) return "underweight"
  if(bmi < 25.0) return "normal"
  if(bmi < 30.0) return "overweight"
  else return "obese"
 }
