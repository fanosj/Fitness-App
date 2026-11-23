import { useEffect, useRef } from "preact/hooks";
import beepUrl from "./assets/mixkit-repeating-arcade-beep-1084.wav"

/**
 * Ha véget ér az időzítő a pihenéshez, akkor egy hangot ad ki
 * @param endTime - mikor ér véget az időzítő (ms), ha 0 akkor nincs pihenő
 */
export function useRestAlarm(endTime : number) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    if (!audioRef.current && typeof Audio !== "undefined") {
        //audió betöltése
        audioRef.current = new Audio(beepUrl);
    }
    useEffect(() => {
        const timeLeft = endTime - Date.now()
        const audio = audioRef.current
        //ha már lejárt vagy nem létezik akkor kilépünk
        if(timeLeft <= 0) return;
        //beállítunk egy setTimeout-ot akkorra amikor lejárna az időzítő
        const id = setTimeout(() => {audio?.play().catch((err) => console.warn("Could not play sound:", err));}, timeLeft);
        //ha töröljük akkor a setTimeout is törlődik
        return () => clearTimeout(id);
    }, [endTime])

}
