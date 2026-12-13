import { Landscape } from "./Landscape";
export default function Football({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <path
        fill="#F7F5F0"
        opacity=".18"
        d="M0 315h640v22H0zm0 53h640v42H0zm0 99h640v73H0Z"
      />
      <path
        stroke="#F7F5F0"
        strokeWidth="5"
        fill="none"
        d="M545 314v-79h118M0 457l640-90M338 303l184 237"
      />
      <g fill="#1C1B18">
        <ellipse cx="463" cy="376" rx="100" ry="5" opacity=".45" />
        <circle cx="423" cy="192" r="16" />
        <path d="M413 201l-10 41 20 37-12 32-5 54 14-1 24-62 26 14 81 7-1-12-63-14-34-31-17-57Z" />
        <path
          d="M416 223l-63 45m77-45 36 17 44-20"
          stroke="#1C1B18"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M413 210l-21 17 9 21 12-8 6 33 38-10-11-27 14 7 7-18-35-16Z"
          fill="#F7F5F0"
        />
        <path d="M417 214l16 52 9-2-12-54Z" fill="#D95D39" />
        <path d="M405 354l16 5 12 12-35 2zm134-44 14-12 4 28-16-3Z" />
        <circle cx="581" cy="297" r="19" fill="#F7F5F0" />
        <path d="M580 287l10 7-4 11h-12l-3-11Z" />
      </g>
    </Landscape>
  );
}
