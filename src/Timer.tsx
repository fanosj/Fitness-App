import { useEffect, useState } from "preact/hooks"
import { formatDuration } from "./helperFunctions";

export function Timer({startTime}: {startTime : number |null}) {
    const [now, setNow] = useState<number>(Date.now())
    useEffect(() => {
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(interval);
      }, []);
    return (
        startTime !== null && <span>{formatDuration(startTime, now)}</span>
    )
}