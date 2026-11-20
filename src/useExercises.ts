import { useEffect, useState } from "preact/hooks";
import { loadExercises, toExercise } from "./exerciseAPI";
import { useLocalStorage } from "./useLocalStorage";
import { Exercise, LibraryStatus } from "./models";
import { defaultExerciseLibrary} from "./exercises"

export function useExercises() {
    const [exerciseLibrary, setExerciseLibrary] = useLocalStorage<Exercise[]>("library",[])
    const [status, setStatus] = useState<LibraryStatus>(exerciseLibrary.length === 0 ? "loading" : "ready")
    useEffect(() => {
        if(exerciseLibrary.length > 0) {
            return;
        }
        async function load() {
            try {
                const data = await loadExercises()
                const library = data.results.map(toExercise)
                setExerciseLibrary(library)
                setStatus("ready")
            }
            catch (e) {
                console.error(e)
                setStatus("error")
            }
        }
        load()
    }, [])
    return {exerciseLibrary : status === "error" ? defaultExerciseLibrary : exerciseLibrary, status }
}