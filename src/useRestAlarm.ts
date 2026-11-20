import { useEffect, useRef } from "preact/hooks";
import beepUrl from "./assets/mixkit-repeating-arcade-beep-1084.wav"

export function useRestAlarm(endTime : number) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    if (!audioRef.current && typeof Audio !== "undefined") {
        audioRef.current = new Audio(beepUrl);
    }
    useEffect(() => {
        const timeLeft = endTime - Date.now()
        const audio = audioRef.current
        if(timeLeft <= 0) return;
        const id = setTimeout(() => {audio?.play().catch((err) => console.warn("Could not play sound:", err));}, timeLeft);
        return () => clearTimeout(id);
    }, [endTime])

}
