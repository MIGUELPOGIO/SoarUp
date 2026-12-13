import { Profile, sports, nutrition } from "./engine";
import { guideFor, initialFocus } from "@/lib/sportGuides";
import { useState } from "react";
export function ProfileForm({
  initial,
  submit,
}: {
  initial: Profile;
  submit: (p: Profile) => void;
}) {
  const [p, set] = useState(() => ({
    ...initial,
    event: initialFocus(initial.sport, initial.event),
  }));
  const guide = guideFor(p.sport);
  const [custom, setCustom] = useState(() => !guide.options.includes(p.event));

  const [manual, override] = useState(false);
  const [units, switchUnits] = useState(initial.imperial);
  function field(
    k: keyof Profile,
    label: string,
    choices?: string[],
    min = 0,
    max = 300,
  ) {
    const value = p[k];
    return (
      <label>
        {label}
        {choices ? (
          <select
            value={value as string}
            onChange={(e) => {
              const v =
                typeof value === "number" ? +e.target.value : e.target.value;
              const next = { ...p, [k]: v };
              if (k === "sport") {
                setCustom(false);
                next.event = guideFor(next.sport).options[0];
              }
              if (k === "activity") override(true);
              if (!manual && (k === "days" || k === "sport"))
                next.activity =
                  next.days <= 2
                    ? 1
                    : next.days <= 5
                      ? 2
                      : next.days === 7 &&
                          ["Running", "Swimming"].includes(next.sport)
                        ? 4
                        : 3;
              set(next);
            }}
          >
            {choices.map((s, i) => (
              <option key={s} value={typeof value === "number" ? i : s}>
                {s}
              </option>
            ))}
          </select>
        ) : (
          <input
            required={!!min || typeof value === "string"}
            name={k}
            type={typeof value === "number" ? "number" : "text"}
            min={min}
            max={max}
            step={k === "age" ? 1 : "any"}
            defaultValue={String(value || "")}
          />
        )}
      </label>
    );
  }
  const factor = units ? 2.20462262 : 1,
    length = units ? 2.54 : 1;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const next = { ...p, event: p.event.trim(), imperial: units };
        f.forEach((v, k) =>
          Object.assign(next, {
            [k]:
              typeof p[k as keyof Profile] === "number"
                ? Number(v)
                : String(v).trim(),
          }),
        );
        if (units) {
          next.height =
            Number(f.get("feet")) * 30.48 + Number(f.get("inch")) * 2.54;
        }
        for (const k of ["weight", "target"] as const) next[k] /= factor;
        for (const k of ["waist", "hips", "chest", "span"] as const)
          next[k] *= length;
        if (
          next.height < 100 ||
          next.height > 250 ||
          next.weight < 30 ||
          next.weight > 300 ||
          next.fat > 65 ||
          !next.name
        )
          return alert(
            "Check name, height (100–250 cm), weight (30–300 kg) and body fat (up to 65%).",
          );
        if (next.age < 18 && !f.has("consent"))
          return alert("Parent or guardian consent is required for minors.");
        submit(next);
      }}
    >
      <h3>Training profile</h3>
      <div className="fields">
        {field("name", "Name")}
        {field("sport", "Sport", Object.keys(sports))}
        <div className="sport-guide">
          <label htmlFor="sport-focus">{guide.label}</label>
          <select
            id="sport-focus"
            aria-describedby="focus-help"
            value={custom ? "custom" : p.event}
            onChange={(e) => {
              setCustom(e.target.value === "custom");
              set({
                ...p,
                event: e.target.value === "custom" ? "" : e.target.value,
              });
            }}
          >
            {guide.options.map((option, i) => (
              <option key={option} value={option}>
                {option}
                {i === 0 ? " (start here)" : ""}
              </option>
            ))}
            <option value="custom">Other (enter your own)</option>
          </select>
          {custom && (
            <label>
              Your own choice
              <input
                required
                pattern=".*\S.*"
                title="Enter your choice or select an option above."
                value={p.event}
                onChange={(e) => set({ ...p, event: e.target.value })}
              />
            </label>
          )}
          <p id="focus-help" aria-live="polite">
            {guide.hint}
          </p>
        </div>
        {field("level", "Level", ["Beginner", "Intermediate", "Advanced"])}
        {field("goal", "Goal", [
          "Performance",
          "Muscle gain",
          "Fat loss",
          "General fitness",
        ])}
        <label>
          Days per week
          <select
            value={p.days}
            onChange={(e) => {
              const days = +e.target.value;
              set({
                ...p,
                days,
                activity: manual
                  ? p.activity
                  : days <= 2
                    ? 1
                    : days <= 5
                      ? 2
                      : days === 7 && ["Running", "Swimming"].includes(p.sport)
                        ? 4
                        : 3,
              });
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        {field("activity", "Activity", [
          "Sedentary",
          "Light",
          "Moderate",
          "Heavy",
          "Athlete · twice daily",
        ])}
        {field("gear", "Equipment", [
          "Full gym",
          "Bodyweight",
          "Dumbbells",
          "Bands",
        ])}
        {field("phase", "Season", [
          "Off-season",
          "Pre-season",
          "In-season",
          "Competition week",
        ])}
        {field("injury", "Injuries or limitations")}
      </div>
      <h3>Body profile</h3>
      <label>
        Display units
        <select
          value={+units}
          onChange={(e) => {
            const f = new FormData(e.target.form!);
            const n = {
              ...p,
              height: units
                ? (Number(f.get("feet")) * 12 + Number(f.get("inch"))) * 2.54
                : Number(f.get("height")),
            };
            for (const k of ["weight", "target"] as const)
              n[k] = Number(f.get(k)) / factor;
            for (const k of ["waist", "hips", "chest", "span"] as const)
              n[k] = Number(f.get(k)) * length;
            set(n);
            switchUnits(!!+e.target.value);
          }}
        >
          <option value="0">Metric</option>
          <option value="1">Imperial</option>
        </select>
      </label>
      <div className="fields">
        {field("age", "Age", undefined, 13, 100)}
        {field("sex", "Sex for estimate", ["Female", "Male"])}
        {field("fat", "Body fat % · optional")}
        {field("diet", "Diet and allergies")}
      </div>
      <div className="fields" key={String(units)}>
        {units ? (
          <>
            <label>
              Feet
              <input
                required
                name="feet"
                type="number"
                defaultValue={Math.floor(p.height / 30.48)}
              />
            </label>
            <label>
              Inches
              <input
                required
                type="number"
                name="inch"
                min="0"
                max="11.99"
                step="any"
                defaultValue={+((p.height / 2.54) % 12).toFixed(2)}
              />
            </label>
          </>
        ) : (
          field("height", "Height (cm)", undefined, 100, 250)
        )}
        {(["weight", "target", "waist", "chest", "hips", "span"] as const).map(
          (k, i) => (
            <label key={k}>
              {
                [
                  "Weight",
                  "Target weight",
                  "Waist",
                  "Chest",
                  "Hips",
                  "Wingspan",
                ][i]
              }{" "}
              ({i < 2 ? (units ? "lb" : "kg") : units ? "in" : "cm"})
              <input
                name={k}
                type="number"
                step="any"
                min="0"
                required={!i}
                defaultValue={
                  +(p[k] * (i < 2 ? factor : 1 / length)).toFixed(2) || ""
                }
              />
            </label>
          ),
        )}
      </div>
      <p>
        Target and measurements are optional. Saving regenerates your schedule.
      </p>
      <label>
        <input type="checkbox" name="consent" /> Under 18 only · My parent or
        guardian approves.
      </label>
      <button className="primary">Save & see results</button>
    </form>
  );
}
export function Results({
  p,
  type,
  minutes,
}: {
  p: Profile;
  type: string;
  minutes: number;
}) {
  if (p.age < 18)
    return (
      <p>
        Ask a parent and pediatric dietitian to help plan your meals. Adult
        energy targets are disabled.
      </p>
    );
  const n = nutrition(p, type, minutes);
  return (
    <>
      <h3>
        {type} day · {p.goal}
      </h3>
      {[
        [n.bmr + " kcal", "BMR · energy at rest"],
        [n.t + " kcal", "TDEE · estimated daily expenditure"],
        [n.kcal + " kcal", "Food energy for your goal"],
        [n.water + " L", "Estimated daily fluids"],
        ...(["protein", "carbs", "fat"] as const).map((k, i) => [
          n[k] + " g",
          k +
            " · " +
            Math.round(((n[k] * (i === 2 ? 9 : 4)) / n.kcal) * 100) +
            "% · " +
            ["muscle repair", "training fuel", "essential fats"][i],
        ]),
      ].map(([a, b]) => (
        <div className="line" key={b}>
          <span>{b}</span>
          <strong>{a}</strong>
        </div>
      ))}
      <details>
        <summary>Why these numbers?</summary>
        <p>
          {p.fat
            ? "Katch–McArdle uses estimated lean mass"
            : "Mifflin–St Jeor uses height, weight, age and sex"}
          . Activity and extra logged minutes adjust expenditure. Day type and
          goal adjust intake. Estimates are rounded and individual needs vary.
          BMI {n.bmi} can be misleading for muscular athletes.
        </p>
      </details>
    </>
  );
}
