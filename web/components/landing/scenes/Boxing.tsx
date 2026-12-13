import { Gym, Landscape } from "./Landscape";
export default function Boxing({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <Gym />
      <path
        fill="none"
        stroke="#1C1B18"
        strokeWidth="5"
        d="M533 0v63l-28 45h56l-28-45"
      />
      <rect x="496" y="100" width="74" height="196" rx="23" fill="#1C1B18" />
      <path fill="#B5472A" d="M496 121h74v14h-74zm0 138h74v14h-74z" />
      <g fill="#1C1B18">
        <circle cx="409" cy="188" r="17" />
        <path d="M399 196l-19 26 5 68-32 76 24 1 27-56 7-22 30 30 10 47h19l-12-57-33-44 2-55-15-15Z" />
        <path
          fill="none"
          stroke="#1C1B18"
          strokeWidth="17"
          strokeLinecap="round"
          d="M413 217l66-14m-91 13 15 26 31-35"
        />
        <path fill="#3B6E5C" d="M383 261l44-4 18 26-25 19-10-16-5 21-29-6Z" />
        <rect x="471" y="188" width="28" height="28" rx="10" fill="#B5472A" />
        <rect x="421" y="181" width="26" height="33" rx="11" fill="#D95D39" />
        <path d="M352 363l24-2 14 12h-43zm98 0h17l16 10h-34Z" />
      </g>
    </Landscape>
  );
}
