import { Landscape, Trees } from "./Landscape";
export default function Beginner({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <Trees />
      <path fill="#3B6E5C" d="M0 364q175-56 355-37t285-17v230H0Z" />
      <path
        fill="#D95D39"
        d="M273 540q-40-92 216-156t-70-71q409-4 116 87-165 53-86 140Z"
      />
      <path fill="#F7F5F0" d="M360 540q-12-91 154-149-134 60-114 149Z" />
      <path
        fill="#1C1B18"
        d="M0 370q188-28 385 34L192 540H0Zm640-13q-11 47-139 94l57 89h82Z"
      />
      <g fill="#3B6E5C">
        <path d="M636 488q-47-32-97-25 62 9 101 49zm4-9q-30-71-57-74l57 92zm-42 12-96 6 112 9Z" />
      </g>
      <g transform="translate(472 208)" fill="#1C1B18">
        <ellipse cx="0" cy="162" rx="52" ry="4" fill="#B5472A" />
        <path d="M-9 14l-3-14q-3-18 14-19 16 1 14 17l4 6-5 2-1 9-10-1-4 11Z" />
        <path d="M-9-13Q-32-29-35-9t-21 16q20 14 31-4l14-9" />
        <path d="M-10 70L8 84l-32 44-47-12 1-11 38 2 8-37Z" />
        <path d="M-26 63L2 65l31 39 6 44-11 3-16-39-32-23Z" />
        <path
          d="M-18 74l-8 6 2-23 6-30q7-17 25-9l8 27-4 20 5 15-22-2Z"
          fill="#B5472A"
        />
        <path d="M-15 24Q-39 36-45 52l12 31 9-4-6-22 19-16M5 24l18 31 20-23 6 5-21 36H17L0 47Z" />
        <path d="M-26 67l36 1-1 14-36-6Z" />
        <path
          fill="#F7F5F0"
          d="M28 147h12l15 8v5H29Zm-99-43 5 13-11 14-4-1 1-25Z"
        />
        <path d="M-18 26q6-10 18-10l-7 26-13 10Z" fill="#D95D39" />
      </g>
    </Landscape>
  );
}
