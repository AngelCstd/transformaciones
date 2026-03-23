import { Escalar, Rotar } from "@/types/Transforms";
import Button from "../atom/Button";
import PointForm from "../atom/PointForm";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { NumberInput } from "../atom/Input";
import { Shape } from "@/types/Shapes";
import React from "react";
import { ValidPoint } from "@/types/Basic";
import { transformPoints } from "@/strategies/shapes";

export default function EscalateForm({
  transform,
  index,
  shape,
  onEditFunction,
}: {
  transform: Escalar;
  index: number;
  shape: Shape;
  onEditFunction: (func: Escalar, funcIndex: number) => void;
}) {
  const onChangePercent = (value: number | null) => {
    onEditFunction(
      {
        ...transform,
        percent: value,
      },
      index,
    );
  };

  const onSelectShapePoint = (point: number) => {
    onEditFunction({ ...transform, point }, index);
  };

  if (transform.point === null) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
        <h1 className="text-gray-800 text-sm">
          ¿Que punto quieres que sea el pivote?
        </h1>
        <div className="grid grid-cols-2 auto-cols-max gap-2">
          {transformPoints(
            shape.points as ValidPoint[],
            shape.transforms || [],
            shape.currentTransform || null,
          ).map((point, index) => (
            <React.Fragment key={index}>
              <span className="text-gray-800">{`${index + 1}) (${point.x}, ${point.y})`}</span>
              <Button onClick={() => onSelectShapePoint(index)}>
                {" "}
                Seleccionar {index + 1}
              </Button>
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (!transform.is_valid) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
        <h1 className="text-gray-800 text-sm">
          ¿Cual es el porcentaje de escalamiento?
        </h1>
        <NumberInput value={transform.percent} onChange={onChangePercent} />
        {transform.percent !== null && (
          <Button
            onClick={() =>
              onEditFunction({ ...transform, is_valid: true }, index)
            }
            icon={CheckCircle}
          >
            Confirmar
          </Button>
        )}
      </div>
    );
  }
  return null;
}
