import Crossfade from "./Crossfade";
import { Moon, Utensils, Clock3, Dumbbell, Sun } from "lucide-react";
import { intro, sports } from "@/lib/landingData";
import ReadinessRing from "./ReadinessRing";
export default function PhonePreview({
  selected,
  easy,
  toggle,
}: {
  selected: number;
  easy: boolean;
  toggle: () => void;
}) {
  const sport = sports[selected];
  return (
    <section className="sample" aria-label="Sample preview">
      <div className="device">
        <div className="previewTop">
          <span>Today</span>
          <span>Sample preview</span>
        </div>
        <div className="greeting">
          <div>
            <small>{intro.date}</small>
            <strong>{intro.greeting}</strong>
          </div>
          <Sun size={26} aria-hidden="true" />
        </div>
        <div className="meters">
          <ReadinessRing value={sport.readiness} label="Readiness" />
          <ReadinessRing value={sport.recovery} label="Recovery" />
        </div>
        <div className="example" aria-live="polite" aria-atomic="true">
          <div className="exampleLabel">
            <Dumbbell size={16} aria-hidden="true" />
            Today&apos;s session
          </div>
          <Crossfade value={2 * selected + Number(easy)}>
            {(index) => {
              const sample = sports[Math.floor(index / 2)];
              const item = index % 2 ? sample.light : sample.session;
              return (
                <>
                  <strong>{item.title}</strong>
                  <span>
                    {item.focus} <Clock3 size={13} aria-hidden="true" />
                    <b>{item.minutes} min</b>
                  </span>
                  <p>{item.why}</p>
                </>
              );
            }}
          </Crossfade>
          <div className="fuel">
            <Utensils size={16} aria-hidden="true" />
            <Crossfade value={selected}>
              {(i) => <>Fuel: {sports[i].meal}</>}
            </Crossfade>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={easy}
          onClick={toggle}
        >
          <Moon size={16} aria-hidden="true" />
          Bad Day mode
          <i />
        </button>
      </div>
    </section>
  );
}
