import { Ground, Landscape } from "./Landscape";
export default function Basketball({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <Ground />
      <path
        stroke="#1C1B18"
        strokeWidth="8"
        fill="none"
        d="M620 358V123h-31m0-64v106"
      />
      <path
        stroke="#F7F5F0"
        strokeWidth="3"
        fill="none"
        d="M531 146l11 38h27l13-38m-44 0 27 38m11-38-30 38m-2-38 29 26m-9-26-25 25"
      />
      <path stroke="#B5472A" strokeWidth="7" d="M525 146h64" />
      <circle cx="509" cy="108" r="19" fill="#B5472A" />
      <path
        stroke="#1C1B18"
        fill="none"
        strokeWidth="2"
        d="M491 107l36 4m-22-21 7 36m-15-32q12 12 3 30m17-32q-8 13 5 27"
      />
      <g fill="#1C1B18">
        <circle cx="443" cy="175" r="16" />
        <path d="M436 181l-19 29-5 43 35 2 14-60-16-11Z" />
        <path
          d="M451 205l23-46 29-35m-79 77-28 24-43-8"
          stroke="#1C1B18"
          strokeLinecap="round"
          strokeWidth="13"
          fill="none"
        />
        <path d="M423 189l24 1 9 27-8 27-38-6Z" fill="#3B6E5C" />
        <path d="M413 236l35 4 39-17 18 59-9 3-18-38-32 29-22 42-54-12 3-9 39 1Z" />
        <path d="M496 281l12-4 12 13-25 3zm-124 12 9 10-16 14-4-3Z" />
      </g>
    </Landscape>
  );
}
