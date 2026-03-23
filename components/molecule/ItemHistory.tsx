import { transformPoints } from "@/strategies/shapes";
import { ValidPoint } from "@/types/Basic";
import { Shape } from "@/types/Shapes";
import { Transform } from "@/types/Transforms";
import { useState } from "react";
import Button from "../atom/Button";
import { ArrowBigDown, ArrowBigUp, ExternalLink } from "lucide-react";

interface ItemHistoryProps {
  index: number;
  shape: Shape;
  transform: Transform;
  select: boolean;
  onSelect: (index: number) => void;
}

const ItemHistory = ({
  index,
  shape,
  transform,
  select,
  onSelect,
}: ItemHistoryProps) => {
  const { type } = transform;
  const { points, transforms } = shape as Shape & { points: ValidPoint[] };
  const [show, setShow] = useState(false);

  return (
    <li
      className={`flex flex-col items-center gap-2 w-full ${select ? "shadow-lg rounded-lg px-4 border mt-2 border-blue-500" : "border-b border-gray-300"}  last:border-b-0 py-3`}
    >
      <div className="flex gap-2 items-center justify-between w-full">
        <span className="text-gray-800 font-bold">{`${index + 1}.- ${type.charAt(0).toUpperCase() + type.slice(1)}`}</span>
        {select && <span className="text-blue-500 text-xs">Seleccionado</span>}
      </div>
      <div className="w-full">
        {transform.type === "trasladar" && (
          <span className="text-gray-500 text-xs">{`Trasladar a (${transform.destination.x}, ${transform.destination.y})`}</span>
        )}
        {transform.type === "rotar" && (
          <span className="text-gray-500 text-xs">{`Rotar ${transform.angle} grados alrededor de (${transform.point.x}, ${transform.point.y})`}</span>
        )}
        {transform.type === "escalar" && (
          <span className="text-gray-500 text-xs">{`Escalar al ${transform.percent}%`}</span>
        )}
      </div>
      {show && (
        <ul className="flex flex-col items-start gap-1 w-full bg-gray-100 p-2 rounded-md">
          {transformPoints(points, transforms || [], index + 1).map(
            (point, pointIndex) => (
              <li key={pointIndex} className="text-gray-500 text-xs">
                {`P${pointIndex + 1}: (${point.x}, ${point.y})`}
              </li>
            ),
          )}
        </ul>
      )}
      <div className="grid grid-cols-2 gap-2 w-full">
        <Button
          onClick={() => setShow(!show)}
          icon={!show ? ArrowBigDown : ArrowBigUp}
        >
          {show ? "Ocultar" : "Mostrar"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => onSelect(index)}
          icon={ExternalLink}
        >
          graficar
        </Button>
      </div>
    </li>
  );
};
export default ItemHistory;
