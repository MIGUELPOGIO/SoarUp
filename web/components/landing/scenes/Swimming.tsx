import { Landscape } from "./Landscape";
export default function Swimming({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <path fill="#3B6E5C" d="M0 251h640v289H0z" />
      <path
        fill="#F7F5F0"
        opacity=".38"
        d="M0 251h640v87L0 461zm0 246 640-115v46L0 530Z"
      />
      <path
        fill="#F7F5F0"
        d="M392 257h133l-75 5h-46zm-20 16 177-4-28 5-145 5zm-10 38 225-7-9 6-164 7Z"
      />
      <path
        stroke="#D95D39"
        strokeWidth="9"
        strokeDasharray="15 4"
        d="M0 295l640-23M0 421l640-74M0 540l640-77"
      />
      <path
        fill="#1C1B18"
        d="M307 327q48-18 101-18l54-10 16 14 77-3 43 4-78 12-173 13Z"
      />
      <path
        stroke="#1C1B18"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="17"
        fill="none"
        d="M456 309l-26-60-53 25-6 17"
      />
      <circle cx="488" cy="303" r="18" fill="#1C1B18" />
      <path fill="#D95D39" d="M468 306a20 20 0 0 1 37-13Z" />
      <path
        fill="#F7F5F0"
        d="M268 321l75 8-8-16 30 14 34-3 78-5-22 8 74-9-48 16 125-13-89 18-237 10ZM387 290l-28-11 23 4zm185 16 28-13-13 11z"
      />
    </Landscape>
  );
}
