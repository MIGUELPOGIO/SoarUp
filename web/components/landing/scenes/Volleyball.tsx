import { Ground, Landscape } from "./Landscape";
export default function Volleyball({ alt }: { alt: string }) {
  return (
    <Landscape alt={alt}>
      <Ground />
      <path fill="#1C1B18" d="M556 135h9v235h-9z" />
      <g stroke="#F7F5F0" strokeWidth="2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M560 ${163 + i * 14}h80M${562 + i * 14} 163v70`} />
        ))}
      </g>
      <path stroke="#F7F5F0" strokeWidth="7" d="M556 163h84" />
      <circle cx="515" cy="114" r="18" fill="#F7F5F0" />
      <path
        fill="none"
        stroke="#3B6E5C"
        strokeWidth="3"
        d="M507 99q2 27 25 18m-19-4-10 13"
      />
      <g fill="#1C1B18">
        <circle cx="447" cy="174" r="15" />
        <path d="M438 164q-28-17-38 16l-18 9q24 3 31-5t25-10" />
        <path d="M441 182l-24 55-7 57-56 7v13l70-1 17-45 11 41-35 17 7 11 53-19-19-115-8-22Z" />
        <path
          d="M454 202l20-53 25-31m-62 80-39 24-28-20"
          stroke="#1C1B18"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M438 188l23 6-4 43-41-3Z" fill="#B5472A" />
      </g>
    </Landscape>
  );
}
