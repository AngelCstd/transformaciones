import { Point, ValidPoint } from "./Basic";

type BasicTransform = {
  is_valid?: boolean;
};

export type Trasladar = {
  type: "trasladar";
  point: null | number;
  destination: Point;
} & BasicTransform;

export type Rotar = {
  type: "rotar";
  point: Point;
  angle: number | null;
} & BasicTransform;

export type Escalar = {
  type: "escalar";
  percent: number | null;
  point: null | number;
} & BasicTransform;

export type Transform = Trasladar | Rotar | Escalar;

export interface TransformStrategy {
  action: (points: ValidPoint[], transform: Transform) => ValidPoint[];
  init: () => Transform;
}

export type DispatcherStrategyTransform = {
  [key in Transform["type"]]: TransformStrategy;
};
