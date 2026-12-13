import { useState, type ReactNode } from "react";

// Keep at most two layers. React preserves the outgoing panel by its key.
export default function Crossfade({
  value,
  children,
  className = "",
}: {
  value: number;
  children: (index: number) => ReactNode;
  className?: string;
}) {
  const [layers, setLayers] = useState([value]);
  if (layers[0] !== value) setLayers([value, layers[0]]);
  return (
    <div className={"swap " + className}>
      {layers.map((index, i) => (
        <div key={index} aria-hidden={i !== 0}>
          {children(index)}
        </div>
      ))}
    </div>
  );
}
