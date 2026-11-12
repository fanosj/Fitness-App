import { Point } from "./models";
import "./ProgressChart.css";

export function ProgressChart({ points }: { points: Point[] }) {
  const height = 150;
  const width = 300;
  const margin = [20, 20, 20, 20];
  const trueHeight = height - (margin[0] + margin[2]);
  const trueWidth = width - (margin[1] + margin[3]);
  const min = Math.min(...points.map((point) => point.weight));
  const max = Math.max(...points.map((point) => point.weight));
  const weightText = Array.from({length : 5}, (_,i) =>min + Math.round((max- min)/4 * i ))
  function toX(index: number): number {
    return (trueWidth / (points.length - 1)) * index + margin[1];
  }
  function toY(num: number): number {
    if (min === max) return height / 2;
    return trueHeight - (trueHeight / (max - min)) * (num - min) + margin[0];
  }
  return points.length < 2 ? (
    //majd lesz jobb szöveg
    <p className="progress-chart__empty">
      Nincs elég adat ahoz hogy statisztikát lehessen mutatni belőle
    </p>
  ) : (
    <svg
      className="progress-chart"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
    >
      {weightText.map((wt, index) => (
        <line className="progress-chart__grid" key = {index} x1 = {margin[3]} x2 = {width-margin[1]} y1 = {toY(wt)} y2 = {toY(wt)} stroke="black"></line>
      ))}
      <polyline
        className="progress-chart__line"
        points={points
          .map((point, index) => `${toX(index)},${toY(point.weight)}`)
          .join(" ")}
        fill="none"
        stroke="black"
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
        <text key = {index} className="progress-chart__label" x = {toX(index)} y = {height - margin[2] / 3} text-anchor="middle">{new Date(point.date).toLocaleDateString("hu-HU",{ month: "2-digit", day: "2-digit" })}</text>
      ))}
      {weightText.map((wt,index) => (
        <text key = {index} text-anchor="start" className="progress-chart__label" x = {0} y = {toY(wt)}>{wt}</text>
      ))}
    </svg>
  );
}
