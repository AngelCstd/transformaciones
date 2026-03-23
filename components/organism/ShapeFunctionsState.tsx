import { Shape } from "@/types/Shapes";
import Button from "../atom/Button";
import { dispatcherTransform } from "@/strategies/transforms";
import { Transform } from "@/types/Transforms";
import TranslateForm from "../molecule/TranslateForm";
import RotateForm from "../molecule/RotateForm";
import EscalateForm from "../molecule/EscalateForm";
import { transformPoints } from "@/strategies/shapes";
import { ValidPoint } from "@/types/Basic";
import ItemHistory from "../molecule/ItemHistory";

export default function ShapeFunctionsState({
  shape,
  onSelectFunction,
  onEditFunction,
  onSelectHistory,
}: {
  shape: Shape;
  onSelectHistory: (index: number) => void;
  onSelectFunction: (func: Transform) => void;
  onEditFunction: (func: Transform, funcIndex: number) => void;
}) {
  const [pending]: Transform[] =
    shape.transforms?.filter((t) => !t.is_valid) || [];

  const indexTransform = shape.transforms?.findIndex((t) => !t.is_valid) ?? -1;
  if (pending) {
    if (pending.type === "trasladar" && indexTransform !== -1) {
      return (
        <TranslateForm
          transform={pending}
          index={indexTransform}
          shape={shape}
          onEditFunction={onEditFunction}
        />
      );
    }
    if (pending.type === "rotar" && indexTransform !== -1) {
      return (
        <RotateForm
          transform={pending}
          index={indexTransform}
          onEditFunction={onEditFunction}
        />
      );
    }
    if (pending.type === "escalar" && indexTransform !== -1) {
      return (
        <EscalateForm
          transform={pending}
          index={indexTransform}
          onEditFunction={onEditFunction}
          shape={shape}
        />
      );
    }
    return <h1>No encontramos la función que deseas realizar</h1>;
  }

  return (
    <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4 border">
      <h1 className="text-gray-800 text-sm">
        ¿Que acción quieres realizar con {shape.type}?
      </h1>
      <div className="grid grid-cols-3 auto-cols-max gap-2">
        {Object.keys(dispatcherTransform).map((key) => (
          <Button
            key={key}
            variant="secondary"
            onClick={() =>
              onSelectFunction(
                dispatcherTransform[
                  key as keyof typeof dispatcherTransform
                ].init(),
              )
            }
          >
            {key}
          </Button>
        ))}
      </div>
      <div className="w-full flex flex-col gap-2">
        <h1 className="text-gray-800 text-sm">Coordenadas actuales:</h1>
        <ul className="grid grid-cols-3 gap-2">
          {transformPoints(
            shape.points as ValidPoint[],
            shape.transforms || [],
            null,
          ).map((point, index) => (
            <li key={index} className="text-gray-500 text-xs">
              {`P${index + 1}: (${point.x}, ${point.y})`}
            </li>
          ))}
        </ul>
      </div>
      <div className="w-full flex flex-col gap-2">
        <h1 className="text-gray-800 text-sm">
          Historial de acciones realizadas:
        </h1>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          {shape.transforms?.length === 0 && (
            <span className="text-gray-500">No se han realizado acciones</span>
          )}
          <ul className="w-full">
            {shape.transforms?.map((t, index) => (
              <ItemHistory
                key={index}
                index={index}
                shape={shape}
                transform={t}
                onSelect={onSelectHistory}
                select={shape.currentTransform === index}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
