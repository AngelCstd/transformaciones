import { dispatcher } from "@/strategies/shapes";
import Button from "../atom/Button";
import { Shape } from "@/types/Shapes";

export default function ShapeSelect({
  onShapeSelect,
}: {
  onShapeSelect: (shape: keyof typeof dispatcher) => void;
}) {
  return (
    <div className="w-full flex flex-col items-center justify-center bg-gray-50 p-4 rounded-md shadow gap-4">
      <h1 className="text-gray-800 text-sm">
        Selecciona la figura que deseas agregar
      </h1>
      <div className="grid grid-cols-2 auto-cols-max gap-2">
        {Object.keys(dispatcher).map((shape) => (
          <Button
            key={shape}
            variant="secondary"
            onClick={() => onShapeSelect(shape as Shape["type"])}
          >
            {shape}
          </Button>
        ))}
      </div>
    </div>
  );
}
