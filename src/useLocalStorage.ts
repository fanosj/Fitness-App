import { useEffect, useState } from "preact/hooks";

/**
 * Itt megadunk egy nevet ami alapján a localStorage-ban kereshetünk, majd létrehozunk egy state-et amibe
 * elmentjük a localStorage-ból a jelenlegi elemeket, ha ez sikertelen vagy még nincs semmi benne, akkor
 * az initialValue-t adjuk meg értéknek a useEffect-el pedig folyton frissítjük a localStorage-ot
 * @param key - a változó neve a localStorage-ban
 * @param initialValue - a beállítandó kezdő érték
 * @returns [érték, setter] pár, mint a useState, csak ez mentődik is a localStorage-ba useEffect-el
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const myItem = localStorage.getItem(key);
    if (myItem === null) {
      return initialValue;
    }
    //vissza kell parse-olni az elemet json-ból
    try {
      return JSON.parse(myItem);
    } catch (e) {
      console.warn("Wrong format for the local storage, using backup now");
      return initialValue;
    }
  });
  useEffect(() => {
    //itt rakjuk bele a localStorage-ba a frissült elemet
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);
  return [value, setValue] as const;
}
