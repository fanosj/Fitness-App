import { Point } from "./models";
import "./ProgressChart.css";

export function ProgressChart({ points }: { points: Point[] }) {
  const height = 150;
  const width = 300;
  const margin = { top: 20, right: 20, bottom: 20, left: 20 };
  const trueHeight = height - (margin.top + margin.bottom);
  const trueWidth = width - (margin.left + margin.right);
  const min = Math.min(...points.map((point) => point.weight));
  const max = Math.max(...points.map((point) => point.weight));
  const weightText = Array.from({length : 5}, (_,i) =>min + Math.round((max- min)/4 * i ))
  function toX(index: number): number {
    return (trueWidth / (points.length - 1)) * index + margin.left;
  }
  function toY(num: number): number {
    if (min === max) return height / 2;
    return trueHeight - (trueHeight / (max - min)) * (num - min) + margin.top;
  }
  return points.length < 2 ? (
    <p className="progress-chart__empty">
      Not enough data to show progress yet. Log this exercise in at least two workouts.
    </p>
  ) : (
    <svg
      className="progress-chart"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
    >
      {weightText.map((wt, index) => (
        <line className="progress-chart__grid" key = {index} x1 = {margin.left} x2 = {width-margin.right} y1 = {toY(wt)} y2 = {toY(wt)}></line>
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
        ><title>{point.weight}</title></circle>
      ))}
      {points.map((point,index) => (
        <text key = {point.date} className="progress-chart__label" x = {toX(index)} y = {height - margin.bottom / 3} text-anchor="middle">{new Date(point.date).toLocaleDateString("en-GB",{ month: "2-digit", day: "2-digit" })}</text>
      ))}
      {weightText.map((wt,index) => (
        <text key = {index} text-anchor="start" className="progress-chart__label" x = {0} y = {toY(wt)}>{wt}</text>
      ))}
    </svg>
  );
}
