import { Point } from "./models";

export function ProgressChart({ points }: { points: Point[] }) {
  const height = 150;
  const width = 300;
  const min = Math.min(...points.map((point) => point.weight));
  const max = Math.max(...points.map((point) => point.weight));
  function toX(index: number): number {
    return (width / (points.length - 1)) * index;
  }
  function toY(num: number): number {
    if (min === max) return height / 2;
    return height - (height / (max - min)) * (num - min);
  }
  return points.length < 2 ? (
    //majd lesz jobb szöveg
    <p>Nincs elég adat ahoz hogy statisztikát lehessen mutatni belőle</p>
  ) : (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%">
      <polyline
        points={points
          .map((point, index) => `${toX(index)},${toY(point.weight)}`)
          .join(" ")}
        fill="none"
        stroke="black"
      ></polyline>
    </svg>
  );
}
