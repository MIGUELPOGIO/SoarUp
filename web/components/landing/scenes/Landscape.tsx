import type { ReactNode } from "react";

// Shared horizon keeps the sun aligned when two sports crossfade.
export function Landscape({
  children,
  alt,
}: {
  children: ReactNode;
  alt: string;
}) {
  return (
    <svg
      viewBox="0 0 640 540"
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMaxYMid slice"
      className="sunrise"
    >
      <path fill="#F7F5F0" d="M0 0h640v540H0z" />
      <path fill="#D95D39" opacity=".14" d="M0 0h640v540H0z" />
      <g className="morningSun">
        <circle cx="458" cy="177" r="137" fill="#D95D39" opacity=".09" />
        <circle cx="458" cy="177" r="108" fill="#D95D39" opacity=".18" />
        <circle cx="458" cy="177" r="89" fill="#D95D39" />
      </g>
      <g fill="#F7F5F0">
        <path d="M210 124q40-5 65-4 23-24 48-5 17-8 35 4l71 5zm289 33 55-6q19-13 34-4 28-25 52-12v22zM322 182l53-5 58 5Z" />
      </g>
      <path
        d="M542 80q8-3 13 5 2-10 13-12m-39 25q6-2 10 4 2-7 9-9m-51-26q6-1 9 4 1-8 9-9"
        fill="none"
        stroke="#B5472A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M0 268l190-95 49 29 65-49 83 65 42 7 55 28 63-51 29 2 64-55v391H0Z"
        fill="#B5472A"
        opacity=".32"
      />
      <path
        d="M0 330l210-124 106 24 43-36 77 57 40 14 94-39 70-50v364H0Z"
        fill="#B5472A"
        opacity=".52"
      />
      <path
        d="M0 302q173-117 341-42t299-28v308H0Z"
        fill="#3B6E5C"
        opacity=".75"
      />
      <path d="M0 290q200 50 371 16t269-38v272H0Z" fill="#3B6E5C" />
      {children}
    </svg>
  );
}
export function Trees() {
  return (
    <g fill="#1C1B18">
      {[
        [303, 190, 1.25],
        [337, 233, 0.81],
        [358, 257, 0.64],
        [600, 232, 1],
        [623, 155, 1.8],
        [567, 270, 0.54],
        [580, 269, 0.6],
        [380, 268, 0.52],
      ].map(([x, y, s]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 0l-8 34 4-2-10 26 7-4-12 27 8-3-14 29 23-6v14h4v-14l23 6-14-29 8 3L7 54l7 4L4 32l4 2Z"
        />
      ))}
    </g>
  );
}
export function Gym() {
  return (
    <g fill="#1C1B18">
      <path d="M0 0h640v31H0zM315 0h15v360h-15zM590 0h14v360h-14zM0 170h640v8H0zM0 347h640v193H0z" />
      <path fill="#B5472A" d="M329 347h261l-70 193H95Z" />
      <path fill="#D95D39" d="M330 354h255l-29 73H244Z" />
    </g>
  );
}
export function Ground() {
  return (
    <>
      <path fill="#D95D39" d="M0 333l640-24v231H0Z" />
      <path fill="#F7F5F0" d="M0 373l640-33v4L0 380zm0 140 640-116v6L0 524Z" />
      <ellipse cx="456" cy="373" rx="95" ry="7" fill="#B5472A" />
    </>
  );
}
