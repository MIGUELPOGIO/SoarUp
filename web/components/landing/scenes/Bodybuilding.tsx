import { Gym, Landscape } from "./Landscape";
export default function Bodybuilding({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <Gym />
      <g fill="#1C1B18" transform="translate(460 202)">
        <ellipse cy="168" rx="114" ry="8" />
        <path d="M-22 43l-16 113-16 9 1 5h34L0 79l19 91h34l1-5-16-9L22 43Z" />
        <path d="M-8-17q-21-33 8-35 29 2 8 35v6l34 6-18 48 4 21h-56l4-21-18-48 34-6Z" />
        <path
          d="M-31-5l-25-31-9-43M31-5l25-31 9-43"
          stroke="#1C1B18"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M-24-9Q0 22 24-9l5 23-10 28h-38l-10-28Z" fill="#3B6E5C" />
        <rect x="-129" y="-83" width="258" height="7" rx="3" />
        {[-112, -96, 83, 99].map((x) => (
          <rect key={x} x={x} y="-108" width="13" height="57" rx="4" />
        ))}
      </g>
    </Landscape>
  );
}
