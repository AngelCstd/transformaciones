import { dispatcher } from "@/strategies/shapes";
import ShapeSelect from "../molecule/ShapeSelect";
import ShapePoints from "../molecule/ShapePoints";
import { Shape } from "@/types/Shapes";
import ShapeFunctionsState from "./ShapeFunctionsState";
import { Transform } from "@/types/Transforms";

export default function ShapeState({
  shape,
  setShape,
  index,
}: {
  shape: Shape | {};
  setShape: (index: number, shape: Shape) => void;
  index: number;
}) {
  //En esta parte manejamos la selección de la figura
  const onShapeSelect = (type: keyof typeof dispatcher) =>
    setShape(index, dispatcher[type].init());

  if (!("type" in shape) || !shape.type)
    return <ShapeSelect onShapeSelect={onShapeSelect} />;

  //En este parte manejamos el cambio de los puntos de la figura
  const onChangePoint = (
    pointIndex: number,
    axis: "x" | "y",
    value: number | null,
  ) => {
    if (!("points" in shape)) return;
    const updatedPoints = shape.points.map((point, index) =>
      index === pointIndex ? { ...point, [axis]: value } : point,
    );
    setShape(index, { ...shape, points: updatedPoints } as Shape);
  };
  const onValidateShape = () => {
    setShape(index, { ...shape, is_valid: true } as Shape);
  };

  if (!shape.is_valid) {
    return (
      <ShapePoints
        shape={shape}
        onChangePoint={onChangePoint}
        onValidateShape={onValidateShape}
      />
    );
  }

  //Aqui manejamos ya las funciones que se van a realizar
  const onSelectFunction = (func: Transform) => {
    setShape(index, {
      ...shape,
      transforms: [...(shape.transforms || []), func],
      currentTransform: null,
    });
  };

  const onEditFunction = (func: Transform, funcIndex: number) => {
    if (!shape.transforms) return;
    const updatedTransforms = shape.transforms.map((t, index) =>
      index === funcIndex ? func : t,
    );
    setShape(index, { ...shape, transforms: updatedTransforms } as Shape);
  };

  const onSelectHistory = (funcIndex: number) => {
    if (!shape.transforms) return;
    setShape(index, { ...shape, currentTransform: funcIndex } as Shape);
  };

  return (
    <ShapeFunctionsState
      shape={shape}
      onSelectHistory={onSelectHistory}
      onSelectFunction={onSelectFunction}
      onEditFunction={onEditFunction}
    />
  );
}
