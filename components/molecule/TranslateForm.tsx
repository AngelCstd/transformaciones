import { Shape } from "@/types/Shapes";
import { ValidPoint } from "@/types/Basic";
import { Trasladar } from "@/types/Transforms";
import Button from "../atom/Button";
import PointForm from "../atom/PointForm";
import { CheckCircle } from "lucide-react";
import React from "react";
import { transformPoints } from "@/strategies/shapes";

export default function TranslateForm({
  transform,
  index,
  shape,
  onEditFunction,
}: {
  transform: Trasladar;
  index: number;
  shape: Shape;
  onEditFunction: (func: Trasladar, funcIndex: number) => void;
}) {
  const onSelectShapePoint = (point: number) => {
    onEditFunction({ ...transform, point }, index);
  };

  if (transform.point === null) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
        <h1 className="text-gray-800 text-sm">¿Que punto quieres trasladar?</h1>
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
  const onChangeDestination = (axis: "x" | "y", value: number | null) => {
    onEditFunction(
      {
        ...transform,
        destination: { ...transform.destination, [axis]: value },
      },
      index,
    );
  };
  if (
    transform.destination.x === null ||
    transform.destination.y === null ||
    !transform.is_valid
  ) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
        <h1 className="text-gray-800 text-sm">
          ¿A que punto quieres trasladar el punto {transform.point}?
        </h1>
        <div className="grid grid-cols-3 auto-cols-max gap-2">
          <PointForm
            point={transform.destination}
            onChange={(axis, value) => {
              onChangeDestination(axis, value);
            }}
          ></PointForm>
        </div>
        {transform.destination.x !== null &&
          transform.destination.y !== null && (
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
