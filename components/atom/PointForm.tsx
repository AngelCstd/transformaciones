import { Point } from "@/types/Basic";
import { NumberInput } from "./Input";

export default function PointForm({
  point,
  onChange,
}: {
  point: Point;
  onChange: (axis: "x" | "y", value: number | null) => void;
}) {
  return (
    <>
      <NumberInput
        label="X"
        value={point.x ?? null}
        onChange={(value) => onChange("x", value)}
      />
      <NumberInput
        label="Y"
        value={point.y ?? null}
        onChange={(value) => onChange("y", value)}
      />
    </>
  );
}
