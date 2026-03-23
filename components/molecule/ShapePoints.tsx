import { Shape } from "@/types/Shapes";
import { NumberInput } from "../atom/Input";
import React from "react";
import { dispatcher } from "@/strategies/shapes";
import Button from "../atom/Button";
import { CheckCircle } from "lucide-react";
import PointForm from "../atom/PointForm";

export default function ShapeSelect({
  onChangePoint,
  shape,
  onValidateShape,
}: {
  shape: Shape;
  onChangePoint: (
    pointIndex: number,
    axis: "x" | "y",
    value: number | null,
  ) => void;
  onValidateShape: () => void;
}) {
  const isCompletePoints = !shape.points.some(
    (point: any) => point.x === null || point.y === null,
  );
  const isValidPoints = dispatcher[shape.type].isValidPoints(shape.points);
  return (
    <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
      <h1 className="text-gray-800 text-sm">
        Coloca los puntos para el {shape.type}
      </h1>
      <div className="grid grid-cols-2 auto-cols-max gap-2">
        {shape.points.map((point, index) => (
          <PointForm
            point={point}
            onChange={(axis, value) => onChangePoint(index, axis, value)}
            key={index + "pointshape"}
          />
        ))}
      </div>
      {isCompletePoints && !isValidPoints && (
        <div className="p-4 bg-red-100 text-red-700 rounded">
          Puntos no válidos para un {shape.type}, por favor ajusta los puntos.
        </div>
      )}
      {isCompletePoints && isValidPoints && (
        <Button onClick={onValidateShape} icon={CheckCircle}>
          Guardar coordenadas
        </Button>
      )}
    </div>
  );
}
