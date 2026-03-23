"use client";
import { drawLine, toCanvasCoords } from "@/lib/canvas/helpers";
import { HEIGHT, WIDTH } from "@/lib/constants/canvas";
import { useRef, useEffect } from "react";

export default function Canvas({
  draw,
}: {
  draw: (ctx: CanvasRenderingContext2D) => void;
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gridColor = "#cccccc";

    for (let y = 0; y <= HEIGHT; y += 100) {
      drawLine(
        ctx,
        { x: -WIDTH / 2, y: HEIGHT / 2 - y },
        { x: WIDTH, y: HEIGHT / 2 - y },
        gridColor,
      );
    }
    for (let x = 0; x <= WIDTH; x += 100) {
      drawLine(
        ctx,
        { x: -WIDTH / 2 + x, y: HEIGHT / 2 },
        { x: -WIDTH / 2 + x, y: -HEIGHT / 2 },
        gridColor,
      );
    }
    for (let x = 0; x < WIDTH; x += 100) {}
    const defaultLineAxis = "black";

    drawLine(
      ctx,
      { x: -WIDTH / 2, y: 0 },
      { x: WIDTH / 2, y: 0 },
      defaultLineAxis,
    );
    drawLine(
      ctx,
      { x: 0, y: -HEIGHT / 2 },
      { x: 0, y: HEIGHT / 2 },
      defaultLineAxis,
    );

    draw(ctx);
  }, [draw]);

  return (
    <canvas className="border" ref={canvasRef} width={WIDTH} height={HEIGHT} />
  );
}
