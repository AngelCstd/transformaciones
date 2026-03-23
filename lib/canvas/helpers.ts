import { sortPointsClockwise } from "../geometry/helpers";
import { HEIGHT, WIDTH } from "../constants/canvas";
import { ValidPoint } from "@/types/Basic";

export function toCanvasCoords(p: ValidPoint) {
  return {
    x: WIDTH / 2 + p.x,
    y: HEIGHT / 2 - p.y,
  };
}

export function drawLine(
  ctx: CanvasRenderingContext2D,
  p1: ValidPoint,
  p2: ValidPoint,
  strokeColor = "red",
) {
  const a = toCanvasCoords(p1);
  const b = toCanvasCoords(p2);
  ctx.beginPath();

  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1;

  ctx.stroke();
}

export function drawShape(ctx: CanvasRenderingContext2D, points: ValidPoint[]) {
  if (points.length < 2) return;
  const sortPoints = sortPointsClockwise(points);
  sortPoints.forEach((point, index) => {
    const prevPoint =
      sortPoints.at(index - 1) || sortPoints[sortPoints.length - 1];
    drawLine(ctx, point, prevPoint);
  });
}
