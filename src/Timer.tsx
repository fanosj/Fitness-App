import { useEffect, useState } from "preact/hooks";
import { formatDuration } from "./helperFunctions";

/**
 * Időzítő komponens, ami meg is jeleníti az adott időt a formázó függvény segítségével, és persze
 * itt is beállítható hogy órát is mutasson vagy csak percet és másodpercet
 */
export function Timer({
    /**kezdeti idő */
  startTime,
  /**mutasson-e órát is */
  showHour,
}: {
  startTime: number | null;
  showHour: boolean;
}) {
    /**jelenlegi idő*/
  const [now, setNow] = useState<number>(Date.now());
  useEffect(() => {
    //itt állítjuk be, hogy minden másodpercben tényleg a jelenlegi idő jelenjen meg a képernyő
    //elmentjük a now változóba
    const interval = setInterval(() => setNow(Date.now()), 1000);
    //ha a komponens megszűnik
    return () => clearInterval(interval);
  }, []);
  return (
    startTime !== null &&
    (showHour || Date.now() < startTime) && (
      <span>
        {formatDuration(
          Math.min(startTime, now),
          Math.max(startTime, now),
          showHour,
        )}
      </span>
    )
  );
}
