import {
  Footprints,
  Dumbbell,
  Waves,
  Basketball,
  Timer,
  Goal,
  Volleyball,
  HandFist,
  Check,
} from "lucide-react";
import { sports } from "@/lib/landingData";
const icons = [
  Footprints,
  Dumbbell,
  Waves,
  Basketball,
  Timer,
  Goal,
  Volleyball,
  HandFist,
];
export default function SportChips({
  selected,
  choose,
}: {
  selected: number;
  choose: (index: number) => void;
}) {
  return (
    <fieldset className="sportPicker">
      <legend>Pick your sport</legend>
      <div className="sports">
        {sports.map(({ name }, index) => {
          const Icon = selected === index ? Check : icons[index];
          return (
            <label key={name}>
              <input
                type="radio"
                name="sport"
                checked={selected === index}
                onChange={(e) => {
                  choose(index);
                  e.currentTarget.parentElement?.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }}
              />
              <Icon aria-hidden="true" size={18} />
              {name}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
