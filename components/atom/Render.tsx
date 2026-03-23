import { dispatcher } from "@/strategies/shapes";
import { Shape } from "@/types/Shapes";

export default function Render(ctx: CanvasRenderingContext2D, shapes: Shape[]) {
  shapes.forEach((shape) => {
    if (!shape.is_valid) return;
    const strategy = dispatcher[shape.type];
    strategy.draw(ctx, shape);
  });
}
