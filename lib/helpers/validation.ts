import { Point, ValidPoint } from "@/types/Basic";

export const isValidPoint = (point: Point): point is ValidPoint =>
  point.x !== null && point.y !== null;
