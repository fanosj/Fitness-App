import { useEffect, useState } from "preact/hooks";
import { loadExercises, toExercise } from "./exerciseAPI";
import { useLocalStorage } from "./useLocalStorage";
import { Exercise, LibraryStatus } from "./models";
import { defaultExerciseLibrary} from "./exercises"
/**
 * Ezzel a függvénnyel történik a tényleges api lekérdezés, itt dől el hogy error loading vagy ready 
 * @returns egy objektum: exerciseLibrary (vagy a tartalék library vagy a lekérdezett) és a status
 */
export function useExercises() {
    const [exerciseLibrary, setExerciseLibrary] = useLocalStorage<Exercise[]>("library",[])
    //ha üres a library akkor alapból loading az állapot, ha nem akkor ready hisz már van benne valami
    const [status, setStatus] = useState<LibraryStatus>(exerciseLibrary.length === 0 ? "loading" : "ready")
    useEffect(() => {
        //ha már van valami a library-ben akkor vége
        if(exerciseLibrary.length > 0) {
            return;
        }
        async function load() {
            try {
                const data = await loadExercises()
                const library = data.results.map(toExercise)
                setExerciseLibrary(library)
                //ready-re állítjuk ha kész a folyamat
                setStatus("ready")
            }
            catch (e) {
                //ha hibát kapunk akkor error lesz a státusz
                console.error(e)
                setStatus("error")
            }
        }
        load()
    }, [])
    return {exerciseLibrary : status === "error" ? defaultExerciseLibrary : exerciseLibrary, status }
}