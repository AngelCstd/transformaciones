import { Rotar } from "@/types/Transforms";
import Button from "../atom/Button";
import PointForm from "../atom/PointForm";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { NumberInput } from "../atom/Input";

export default function RotateForm({
  transform,
  index,
  onEditFunction,
}: {
  transform: Rotar;
  index: number;
  onEditFunction: (func: Rotar, funcIndex: number) => void;
}) {
  const [validPoints, setValidPoints] = useState<boolean>(false);

  const onChangePoint = (axis: "x" | "y", value: number | null) => {
    onEditFunction(
      {
        ...transform,
        point: { ...transform.point, [axis]: value },
      },
      index,
    );
  };

  const onChangeAngle = (value: number | null) => {
    onEditFunction(
      {
        ...transform,
        angle: value,
      },
      index,
    );
  };

  if (
    transform.point.x === null ||
    transform.point.y === null ||
    !validPoints
  ) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
        <h1 className="text-gray-800 text-sm">¿Que punto quieres rotar?</h1>
        <div className="grid grid-cols-2 auto-cols-max gap-2">
          <PointForm point={transform.point} onChange={onChangePoint} />
        </div>
        {transform.point.x !== null && transform.point.y !== null && (
          <Button onClick={() => setValidPoints(true)} icon={CheckCircle}>
            Confirmar
          </Button>
        )}
      </div>
    );
  }

  if (!transform.is_valid) {
    return (
      <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
        <h1 className="text-gray-800 text-sm">
          ¿Cual es el ángulo de rotación?
        </h1>
        <NumberInput value={transform.angle} onChange={onChangeAngle} />
        {transform.angle !== null && (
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
