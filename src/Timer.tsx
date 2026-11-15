import { useEffect, useState } from "preact/hooks"
import { formatDuration } from "./helperFunctions";

export function Timer({startTime, showHour}: {startTime : number |null, showHour : boolean}) {
    const [now, setNow] = useState<number>(Date.now())
    useEffect(() => {
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(interval);
      }, []);
    return (
        (  startTime !== null && (showHour || Date.now() < startTime))  && <span>{formatDuration(Math.min(startTime, now), Math.max(startTime,now), showHour)}</span>
    )
}