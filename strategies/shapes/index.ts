import { drawShape } from "@/lib/canvas/helpers";
import {
  arePointsValid,
  distance,
  isEqual,
  isValidRectangle,
  removeDuplicatePoints,
  segmentsIntersect,
  sortPointsClockwise,
  triangleArea,
} from "@/lib/geometry/helpers";
import { Point, ValidPoint } from "@/types/Basic";
import {
  Cuadrado,
  DispatcherStrategyShape,
  Pentagono,
  Rectangulo,
  Triangulo,
} from "@/types/Shapes";
import { dispatcherTransform } from "../transforms";
import { Transform } from "@/types/Transforms";

export const transformPoints = (
  points: ValidPoint[],
  transforms: Transform[],
  indexStop: number | null,
) => {
  let transformPoints = points;
  transforms.forEach((transform, index) => {
    if (transform.is_valid && (indexStop === null || index <= indexStop)) {
      const { action } = dispatcherTransform[transform.type];
      transformPoints = action(transformPoints as ValidPoint[], transform);
    }
  });
  return (transformPoints || points).map((p) => ({
    x: Number(p.x.toFixed(2)),
    y: Number(p.y.toFixed(2)),
  }));
};

export const dispatcher: DispatcherStrategyShape = {
  cuadrado: {
    draw: (ctx: CanvasRenderingContext2D, shape: Cuadrado) => {
      let points = transformPoints(
        shape.points as ValidPoint[],
        shape.transforms || [],
        shape.currentTransform,
      );
      drawShape(ctx, points);
    },
    isValidPoints: (points: Point[]) => {
      if (!isValidRectangle(points)) return false;

      const validPoints = points as ValidPoint[];
      const sorted = sortPointsClockwise(validPoints);
      const [A, B, C, D] = sorted;

      const d1 = distance(A, B);
      const d2 = distance(B, C);
      const d3 = distance(C, D);
      const d4 = distance(D, A);

      return isEqual(d1, d2) && isEqual(d2, d3) && isEqual(d3, d4);
    },
    init(): Cuadrado {
      return {
        type: "cuadrado",
        currentTransform: null,
        points: [
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
        ],
      };
    },
  },
  rectangulo: {
    draw: (ctx: CanvasRenderingContext2D, shape: Rectangulo) => {
      let points = transformPoints(
        shape.points as ValidPoint[],
        shape.transforms || [],
        shape.currentTransform,
      );
      drawShape(ctx, points);
    },
    isValidPoints: isValidRectangle,
    init(): Rectangulo {
      return {
        type: "rectangulo",
        currentTransform: null,
        points: [
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
        ],
      };
    },
  },
  triangulo: {
    draw: (ctx: CanvasRenderingContext2D, shape: Triangulo) => {
      let points = transformPoints(
        shape.points as ValidPoint[],
        shape.transforms || [],
        shape.currentTransform,
      );
      drawShape(ctx, points);
    },
    isValidPoints: (points: Point[]) => {
      if (removeDuplicatePoints(points as ValidPoint[]).length !== 3)
        return false;
      if (points.length !== 3) return false;
      if (!arePointsValid(points)) return false;

      const [A, B, C] = points;

      return !isEqual(triangleArea(A, B, C), 0);
    },
    init(): Triangulo {
      return {
        type: "triangulo",
        currentTransform: null,
        points: [
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
        ],
      };
    },
  },
  pentagono: {
    draw: (ctx: CanvasRenderingContext2D, shape: Pentagono) => {
      let points = transformPoints(
        shape.points as ValidPoint[],
        shape.transforms || [],
        shape.currentTransform,
      );
      drawShape(ctx, points);
    },
    isValidPoints: (points: Point[]) => {
      if (points.length !== 5) return false;
      if (!arePointsValid(points)) return false;
      const validPoints = removeDuplicatePoints(points as ValidPoint[]);
      if (validPoints.length !== 5) return false;
      const sorted = sortPointsClockwise(validPoints);
      let area = 0;
      for (let i = 0; i < 5; i++) {
        const j = (i + 1) % 5;
        area += sorted[i].x * sorted[j].y - sorted[j].x * sorted[i].y;
      }

      if (isEqual(area, 0)) return false;

      for (let i = 0; i < 5; i++) {
        const a1 = sorted[i];
        const a2 = sorted[(i + 1) % 5];

        for (let j = i + 1; j < 5; j++) {
          const b1 = sorted[j];
          const b2 = sorted[(j + 1) % 5];

          // evitar lados vecinos
          if (i === j || (i + 1) % 5 === j || i === (j + 1) % 5) continue;

          if (segmentsIntersect(a1, a2, b1, b2)) {
            return false;
          }
        }
      }

      return true;
    },
    init(): Pentagono {
      return {
        type: "pentagono",
        currentTransform: null,
        points: [
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
          { x: null, y: null },
        ],
      };
    },
  },
};
