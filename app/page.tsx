"use client";

import Button from "@/components/atom/Button";
import Canvas from "@/components/atom/Canvas";
import Render from "@/components/atom/Render";
import ShapeState from "@/components/organism/ShapeState";
import { Shape } from "@/types/Shapes";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [shapes, setShapes] = useState<Shape[]>([]);

  const addShape = () => setShapes((prev) => [{} as Shape, ...prev]);

  const setShape = (index: number, shape: Shape) => {
    setShapes((prev) => {
      const newShapes = [...prev];
      newShapes[index] = shape;
      return newShapes;
    });
  };

  return (
    <div className="flex w-screen h-screen bg-gray-50 border-r">
      <div className="bg-white w-96 h-screen p-6 py-4 border-r shadow-lg flex flex-col gap-4 items-center overflow-y-scroll">
        <Button icon={Plus} onClick={addShape}>
          Agregar figura
        </Button>
        {shapes.map((shape, index) => (
          <ShapeState
            key={index}
            shape={shape}
            index={index}
            setShape={setShape}
          />
        ))}
      </div>
      <div className="">
        <Canvas draw={(ctx) => Render(ctx, shapes)}></Canvas>
      </div>
    </div>
  );
}
