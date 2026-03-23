import { Point } from "@/types/Basic";
import { Transform } from "./Transforms";
export type Cuadrado = {
  type: "cuadrado";
  points: [Point, Point, Point, Point];
} & BasicShape;

export type Pentagono = {
  type: "pentagono";
  points: [Point, Point, Point, Point, Point];
} & BasicShape;

export type Rectangulo = {
  type: "rectangulo";
  points: [Point, Point, Point, Point];
} & BasicShape;

export type Triangulo = {
  type: "triangulo";
  points: [Point, Point, Point];
} & BasicShape;

export type BasicShape = {
  is_valid?: boolean;
  transforms?: Transform[];
  currentTransform: number | null;
};

export type Shape = Cuadrado | Rectangulo | Triangulo | Pentagono;

export interface ShapeStrategy {
  draw(ctx: CanvasRenderingContext2D, shape: Shape): void;
  init(): Shape;
  isValidPoints(points: Point[]): boolean;
}

export type DispatcherStrategyShape = {
  [key in Shape["type"]]: ShapeStrategy;
};
