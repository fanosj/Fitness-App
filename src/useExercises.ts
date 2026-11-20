import { useEffect, useState } from "preact/hooks";
import { loadExercises, toExercise } from "./exerciseAPI";
import { useLocalStorage } from "./useLocalStorage";
import { Exercise } from "./models";
import { defaultExerciseLibrary} from "./exercises"

export function useExercises() {
    const [exerciseLibrary, setExerciseLibrary] = useLocalStorage<Exercise[]>("library",[])
    const [error, setError] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(exerciseLibrary.length === 0)
    useEffect(() => {
        if(exerciseLibrary.length > 0) {
            return;
        }
        async function load() {
            try {
                const data = await loadExercises()
                const library = data.results.map(toExercise)
                setExerciseLibrary(library)
            }
            catch (e) {
                console.error(e)
                setError(true)
            }
            finally {
               setIsLoading(false) 
            }
        }
        load()
    }, [])
    return {exerciseLibrary : error ? defaultExerciseLibrary : exerciseLibrary, error, isLoading }
}