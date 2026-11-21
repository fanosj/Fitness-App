import { useEffect, useState } from "preact/hooks";

export function useLocalStorage<T>(key : string, initialValue : T){
    const [value, setValue] = useState<T>(() =>{
        const myItem = localStorage.getItem(key)
        if(myItem === null) {
            return initialValue;
        }
        try {
          return JSON.parse(myItem)  
        }
        catch(e) {
            console.warn("Wrong format for the local storage, using backup now")
            return initialValue
        }
    })
    useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
    },[value, key])
    return [value, setValue] as const;
}