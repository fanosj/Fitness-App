import { useEffect, useRef } from "preact/hooks";
import audio from "./assets/mixkit-repeating-arcade-beep-1084.wav"

export function useRestTimer(time : number) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    if (!audioRef.current && typeof Audio !== "undefined") {
        audioRef.current = new Audio(audio);
    }
    useEffect(() => {
        const timeLeft = time - Date.now()
        const audio = audioRef.current
        if(timeLeft <= 0) return;
        const id = setTimeout(() => {audio?.play().catch((err) => console.warn("Nem sikerült lejátszani:", err));}, timeLeft);
        return () => clearTimeout(id);
    }, [time])

}