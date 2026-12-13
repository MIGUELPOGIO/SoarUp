import { Sprout, Dumbbell, Medal } from "lucide-react";
import { levels } from "@/lib/landingData";
export default function LevelCards() {
  return (
    <section className="lpWrap lpSection">
      <h2>Built for every level</h2>
      <div className="three levels">
        {[Sprout, Dumbbell, Medal].map((Icon, i) => (
          <article key={levels[i][0]}>
            <Icon size={29} aria-hidden="true" />
            <h3>{levels[i][0]}</h3>
            <p>{levels[i][1]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
