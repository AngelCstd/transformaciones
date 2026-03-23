import {
  calcularDesplazamiento,
  escalar,
  rotar,
  trasladar,
} from "@/lib/geometry/helpers";
import { isValidPoint } from "@/lib/helpers/validation";
import { ValidPoint } from "@/types/Basic";
import {
  DispatcherStrategyTransform,
  Escalar,
  Rotar,
  Transform,
  Trasladar,
} from "@/types/Transforms";

export const dispatcherTransform: DispatcherStrategyTransform = {
  trasladar: {
    action: (points: ValidPoint[], transform: Transform) => {
      const { destination, point, type } = transform as Trasladar;

      if (type !== "trasladar") return points;
      if (point === null || !isValidPoint(destination)) return points;

      const pivote = points[point];
      const desplazamiento = calcularDesplazamiento(destination, pivote);
      return trasladar(points, desplazamiento);
    },
    init: () => ({
      is_valid: false,
      type: "trasladar",
      point: null,
      destination: { x: null, y: null },
    }),
  },
  rotar: {
    action: (points: ValidPoint[], transform: Transform) => {
      const { point, angle, type } = transform as Rotar;
      if (type !== "rotar") return points;
      if (!isValidPoint(point) || angle === null) return points;

      const translatedPoints = trasladar(points, {
        x: -point.x,
        y: -point.y,
      });

      const rotatedPoints = translatedPoints.map((p) => rotar(p, angle));

      return trasladar(rotatedPoints, {
        x: point.x,
        y: point.y,
      });
    },
    init: () => ({
      is_valid: false,
      type: "rotar",
      point: { x: null, y: null },
      angle: null,
    }),
  },
  escalar: {
    action: (points: ValidPoint[], transform: Transform) => {
      const { percent, type, point } = transform as Escalar;
      if (type !== "escalar" || point == null) return points;
      const escalatedPoints = points.map((p) => escalar(p, percent ?? 100));
      const pivote = points[point];
      const desplazamiento = calcularDesplazamiento(
        pivote,
        escalatedPoints[point],
      );
      return trasladar(escalatedPoints, desplazamiento);
    },
    init: () => ({
      is_valid: false,
      type: "escalar",
      point: null,
      percent: null,
    }),
  },
};
