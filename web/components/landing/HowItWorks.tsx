import { ListChecks, CalendarDays, HeartPulse } from "lucide-react";
import { steps } from "@/lib/landingData";
export default function HowItWorks() {
  return (
    <section className="lpWrap lpSection">
      <h2>How it works</h2>
      <ol className="three steps">
        {[ListChecks, CalendarDays, HeartPulse].map((Icon, i) => (
          <li key={steps[i]}>
            <div>
              <Icon aria-hidden="true" />
              <b>0{i + 1}</b>
            </div>
            {steps[i]}
          </li>
        ))}
      </ol>
    </section>
  );
}
