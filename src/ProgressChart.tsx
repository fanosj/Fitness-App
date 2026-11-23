import { Point } from "./models";
import "./ProgressChart.css";

/**
 * Ebben a komponensben kerül megjelenítésre a statisztikában mutatott diagram, ami ugye megkapja a pontokat
 * (getPointsForExercise-ből) és ezekből diagramot csinál
 */
export function ProgressChart({ points }: { points: Point[] }) {
  /**chart magassága */
  const height = 150;
  /**chart szélessége */
  const width = 300;
  /**a chart margója */
  const margin = { top: 20, right: 20, bottom: 20, left: 20 };
  /**margó nélküli magasság */
  const trueHeight = height - (margin.top + margin.bottom);
  /**margó nélküli szélesség */
  const trueWidth = width - (margin.left + margin.right);
  /**A legkisebb érték az adott feladathoz*/
  const min = Math.min(...points.map((point) => point.weight));
  /**A legnagyobb érték az adott feladathoz */
  const max = Math.max(...points.map((point) => point.weight));
  /**Ez a szöveg ami egyenlő részre osztja el a min és max közötti számokat most jelenleg 5 részre a min és maxot 
   * beleértve, ezek kerülnek fel a diagammra
  */
  const weightText = Array.from(
    { length: 5 },
    (_, i) => min + Math.round(((max - min) / 4) * i),
  );
  //A charton belüli koordinátára alakítja a számot az X tengelyen
  function toX(index: number): number {
    return (trueWidth / (points.length - 1)) * index + margin.left;
  }
  //A charton belüli koordinátára alakítja a számot az Y tengelyen
  function toY(num: number): number {
    if (min === max) return height / 2;
    return trueHeight - (trueHeight / (max - min)) * (num - min) + margin.top;
  }
  // csak akkor jelenít meg bármit ha 2 vagy több pont van, így van értelme csak
  return points.length < 2 ? (
    <p className="progress-chart__empty">
      Not enough data to show progress yet. Log this exercise in at least two
      workouts.
    </p>
  ) : (
    <svg
      className="progress-chart"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
    >
      {weightText.map((wt, index) => (
        <line
          className="progress-chart__grid"
          key={index}
          x1={margin.left}
          x2={width - margin.right}
          y1={toY(wt)}
          y2={toY(wt)}
        ></line>
      ))}
      <polyline
        className="progress-chart__line"
        points={points
          .map((point, index) => `${toX(index)},${toY(point.weight)}`)
          .join(" ")}
      ></polyline>
      {points.map((point, index) => (
        <circle
          className="progress-chart__point"
          key={point.date}
          r="3"
          cx={toX(index)}
          cy={toY(point.weight)}
        >
          <title>{point.weight}</title>
        </circle>
      ))}
      {points.map((point, index) => (
        <text
          key={point.date}
          className="progress-chart__label"
          x={toX(index)}
          y={height - margin.bottom / 3}
          text-anchor="middle"
        >
          {new Date(point.date).toLocaleDateString("en-GB", {
            month: "2-digit",
            day: "2-digit",
          })}
        </text>
      ))}
      {weightText.map((wt, index) => (
        <text
          key={index}
          text-anchor="start"
          className="progress-chart__label"
          x={0}
          y={toY(wt)}
        >
          {wt}
        </text>
      ))}
    </svg>
  );
}
