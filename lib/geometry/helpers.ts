import { Point, ValidPoint } from "@/types/Basic";

const EPSILON = 0.0001;

export const isEqual = (a: number, b: number) => Math.abs(a - b) < EPSILON;

export const arePointsValid = (points: Point[]): points is ValidPoint[] =>
  points.every((p) => p.x !== null && p.y !== null);

export const distance = (a: ValidPoint, b: ValidPoint) =>
  Math.hypot(b.x - a.x, b.y - a.y);

export const dot = (a: ValidPoint, b: ValidPoint, c: ValidPoint) => {
  const ab = { x: b.x - a.x, y: b.y - a.y };
  const bc = { x: c.x - b.x, y: c.y - b.y };
  return ab.x * bc.x + ab.y * bc.y;
};

export const isRightAngle = (a: ValidPoint, b: ValidPoint, c: ValidPoint) =>
  isEqual(dot(a, b, c), 0);

export const triangleArea = (a: ValidPoint, b: ValidPoint, c: ValidPoint) =>
  a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y);

const getCentroid = (points: ValidPoint[]): ValidPoint => {
  const sum = points.reduce(
    (acc, p) => ({
      x: acc.x + p.x,
      y: acc.y + p.y,
    }),
    { x: 0, y: 0 },
  );

  return {
    x: sum.x / points.length,
    y: sum.y / points.length,
  };
};

const orientation = (a: ValidPoint, b: ValidPoint, c: ValidPoint) => {
  const val = (b.y - a.y) * (c.x - b.x) - (b.x - a.x) * (c.y - b.y);
  if (isEqual(val, 0)) return 0;
  return val > 0 ? 1 : 2;
};

const onSegment = (a: ValidPoint, b: ValidPoint, c: ValidPoint) => {
  return (
    Math.min(a.x, c.x) <= b.x &&
    b.x <= Math.max(a.x, c.x) &&
    Math.min(a.y, c.y) <= b.y &&
    b.y <= Math.max(a.y, c.y)
  );
};

export const segmentsIntersect = (
  p1: ValidPoint,
  q1: ValidPoint,
  p2: ValidPoint,
  q2: ValidPoint,
) => {
  const o1 = orientation(p1, q1, p2);
  const o2 = orientation(p1, q1, q2);
  const o3 = orientation(p2, q2, p1);
  const o4 = orientation(p2, q2, q1);

  if (o1 !== o2 && o3 !== o4) return true;

  // casos colineales
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;

  return false;
};

export const sortPointsClockwise = (points: ValidPoint[]): ValidPoint[] => {
  const center = getCentroid(points);

  return [...points].sort((a, b) => {
    const angleA = Math.atan2(a.y - center.y, a.x - center.x);
    const angleB = Math.atan2(b.y - center.y, b.x - center.x);

    return angleA - angleB;
  });
};

export const isValidRectangle = (points: Point[]) => {
  if (points.length !== 4) return false;
  if (removeDuplicatePoints(points as ValidPoint[]).length !== 4) return false;
  if (!arePointsValid(points)) return false;

  const sorted = sortPointsClockwise(points);
  const [A, B, C, D] = sorted;

  const d1 = distance(A, B);
  const d2 = distance(B, C);
  const d3 = distance(C, D);
  const d4 = distance(D, A);

  return (
    isEqual(d1, d3) &&
    isEqual(d2, d4) &&
    isRightAngle(A, B, C) &&
    isRightAngle(B, C, D) &&
    isRightAngle(C, D, A) &&
    isRightAngle(D, A, B)
  );
};

export const removeDuplicatePoints = (points: ValidPoint[]) => {
  const seen = new Set();
  return points.filter((p) => {
    const key = `${p.x}-${p.y}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const trasladar = (
  points: ValidPoint[],
  desplazamiento: ValidPoint,
): ValidPoint[] => {
  return points.map((point: ValidPoint) => ({
    x: point.x + desplazamiento.x,
    y: point.y + desplazamiento.y,
  })) as ValidPoint[];
};

export const calcularDesplazamiento = (
  destino: ValidPoint,
  pivote: ValidPoint,
) => ({
  x: destino.x - pivote.x,
  y: destino.y - pivote.y,
});

export const rotar = (point: ValidPoint, angle: number): ValidPoint => {
  const radians = (angle * Math.PI) / 180;
  return {
    x: point.x * Math.cos(radians) - point.y * Math.sin(radians),
    y: point.x * Math.sin(radians) + point.y * Math.cos(radians),
  };
};

export const escalar = (point: ValidPoint, percent: number): ValidPoint => ({
  x: point.x * (percent / 100),
  y: point.y * (percent / 100),
});
