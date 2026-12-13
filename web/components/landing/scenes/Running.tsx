import { Landscape, Trees } from "./Landscape";
export default function Running({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <Trees />
      <path fill="#B5472A" d="M0 479l271-47 203-101 166-45v254H0Z" />
      <path
        fill="#D95D39"
        d="M0 489l490-149 150-54-127 71-146 65 44 13-186 105H0z"
      />
      <path fill="#1C1B18" d="M640 311l-122 81 27 8-109 48-129 92h333Z" />
      <g transform="translate(469 196) scale(1.25)" fill="#1C1B18">
        <path d="M-4 17Q-16 0-3-6 13-11 15 4l4 6-4 1-2 9-9-1-4 11-12-6Z" />
        <path d="M-11 7q-21-10-24 9t-22 12q26 11 30-5t17-12" />
        <path d="M-24 65l23 6-20 39-48-2-8 10-3-4 6-19 9 4 33-4Z" />
        <path d="M-29 71l12-14 41 26 9 38 14 6-1 4-22-1-11-37-37-9Z" />
        <path d="M-12 21q18-3 20 12L-5 67l-26-4 8-23Z" fill="#B5472A" />
        <path d="M-12 27l-28 9-12 27 5 3 15-22 19-3M1 30l16 17 17-17 6 5-19 26-9 1L-4 46" />
        <path d="M-27 54l23 4-2 12-26-6Z" />
      </g>
    </Landscape>
  );
}
