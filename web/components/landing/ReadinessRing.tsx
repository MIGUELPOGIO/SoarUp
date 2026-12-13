import { useEffect, useRef, useState } from "react";
export default function ReadinessRing({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="score">
      <div className="dial">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" />
          <circle
            cx="40"
            cy="40"
            r="34"
            pathLength="100"
            strokeDasharray="100"
            style={{ "--final": 100 - value } as React.CSSProperties}
            strokeDashoffset={visible ? 100 - value : 100}
          />
        </svg>
        <b>{value}%</b>
      </div>
      {label}
    </div>
  );
}
