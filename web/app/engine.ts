export const sports: Record<string, [number[], string[]]> = {
  Running: [
    [0, 2, 1, 3],
    [
      "Build stronger strides and more power on hills.",
      "Keep your torso steady as you tire.",
      "Drive your arms through the finish.",
      "Maintain posture on long runs.",
    ],
  ],
  Swimming: [
    [1, 2, 0, 3],
    [
      "Power your kick and wall push-off.",
      "Build a stronger pull through the water.",
      "Hold a streamlined position.",
      "Stabilize your shoulders during recovery.",
    ],
  ],
  Basketball: [
    [0, 3, 2, 1],
    [
      "Jump higher and control your landing.",
      "Stay strong through contact at the rim.",
      "Stay balanced when changing direction.",
      "Control rebounds overhead.",
    ],
  ],
  Bodybuilding: [
    [3, 1, 0, 2],
    [
      "Develop balanced quads and glutes.",
      "Build back width and thickness.",
      "Brace for compound lifts.",
      "Build upper body muscle.",
    ],
  ],
  Soccer: [
    [0, 2, 3, 1],
    [
      "Accelerate into space.",
      "Resist rotation as you strike.",
      "Stay balanced through tackles.",
      "Keep your upper body stable in duels.",
    ],
  ],
  Boxing: [
    [2, 3, 0, 1],
    [
      "Power your footwork.",
      "Recover your guard after a punch.",
      "Transfer force through your hips.",
      "Maintain a strong guard.",
    ],
  ],
  Volleyball: [
    [0, 3, 1, 2],
    [
      "Build a stronger approach jump.",
      "Control arm deceleration.",
      "Stay stable on landing.",
      "Develop overhead strength for serves.",
    ],
  ],
  Fitness: [
    [0, 1, 2, 3],
    [
      "Make stairs easier.",
      "Build pulling strength.",
      "Improve balance.",
      "Build pushing strength.",
    ],
  ],
};
export const focus = [
  "Lower Body Power",
  "Back & Lats",
  "Core Stability",
  "Upper Body Strength",
  "Rest day",
];
export const seed = {
  name: "Alex Morgan",
  sport: "Running",
  event: "5K",
  level: "Intermediate",
  goal: "Performance",
  days: 5,
  gear: "Full gym",
  injury: "None",
  phase: "Pre-season",
  age: 26,
  sex: "Male",
  height: 178,
  weight: 72,
  target: 0,
  fat: 0,
  waist: 0,
  chest: 0,
  hips: 0,
  span: 0,
  diet: "None",
  activity: 2,
  imperial: false,
};
export type Profile = typeof seed;
export function nutrition(p: Profile, type: string, minutes = 0) {
  const w = p.weight,
    b = p.fat
      ? 370 + 21.6 * w * (1 - p.fat / 100)
      : 10 * w + 6.25 * p.height - 5 * p.age + (p.sex === "Male" ? 5 : -161);
  const t = Math.round(
    b * [1.2, 1.375, 1.55, 1.725, 1.9][p.activity] +
      Math.min(150, Math.max(0, minutes - p.days * 45) * 0.35),
  );
  const bmi = w / (p.height / 100) ** 2;
  const change =
    p.goal === "Muscle gain"
      ? 200
      : p.goal === "Fat loss" && bmi >= 20 && type !== "Competition"
        ? -Math.min(250, t * 0.1, w * 4)
        : 0;
  const kcal = Math.round(
    Math.max(
      1800,
      b * 1.2,
      t + change + (type === "Competition" ? 200 : type === "Rest" ? -80 : 50),
    ),
  );
  const protein = Math.round(
      Math.min(w * (p.sport === "Bodybuilding" ? 2 : 1.6), kcal * 0.075),
    ),
    fat = Math.round(
      (kcal * (["Running", "Swimming"].includes(p.sport) ? 0.25 : 0.3)) / 9,
    );
  return {
    bmr: Math.round(b),
    t,
    kcal,
    protein,
    fat,
    carbs: Math.round((kcal - 4 * protein - 9 * fat) / 4),
    water: Math.min(4, w * 0.033 + (type === "Rest" ? 0 : 0.4)).toFixed(1),
    bmi: bmi.toFixed(1),
  };
}
export function plan(p: Profile) {
  const order = [...sports[p.sport][0]];
  const muscleFocus: Record<string, number> = {
    "Legs & glutes": 0,
    "Back & lats": 1,
    Core: 2,
    "Chest & shoulders": 3,
  };
  if (p.sport === "Bodybuilding" && Object.hasOwn(muscleFocus, p.event)) {
    const focus = muscleFocus[p.event];
    order.unshift(...order.splice(order.indexOf(focus), 1));
  } else if (/keeper|butterfly|center|defen/i.test(p.event))
    order.unshift(...order.splice(order.indexOf(1), 1));
  const week = Array<number>(7).fill(4);
  for (let i = 0; i < p.days; i++)
    week[Math.floor((i * 7) / p.days)] = order[i % 4];
  return week;
}
export function move(week: number[], a: number, b: number) {
  const pool = week.filter((_, i) => i !== a);
  function fill(out: number[], left: number[]): number[] | undefined {
    if (out.length === 7) return out;
    const i = out.length;
    for (const x of i === b ? [week[a]] : new Set([week[i], ...left])) {
      if (x !== 4 && (x === out[i - 1] || (i === 6 && x === out[0]))) continue;
      const j = left.indexOf(x);
      if (i !== b && j < 0) continue;
      const result = fill(
        [...out, x],
        i === b ? left : left.filter((_, k) => k !== j),
      );
      if (result) return result;
    }
  }
  return fill([], pool);
}
export const cues: Record<string, string> = {
  Squat:
    "Stand tall. Sit back and down, then stand. Keep knees tracking over toes.",
  "Reverse lunge":
    "Step back and lower slowly. Push through the front foot. Avoid wobbling.",
  "Glute bridge":
    "Lie on your back with knees bent. Lift hips without arching your back.",
  "Calf raise": "Rise onto your toes. Pause and lower slowly without bouncing.",
  "Bird dog": "Begin on all fours. Extend opposite limbs. Keep hips level.",
  "Dead bug": "Lie on your back. Lower opposite limbs slowly. Avoid arching.",
  "Wall slide": "Face a wall. Slide forearms upward without shrugging.",
  "Prone W": "Lie face down. Draw elbows toward ribs. Keep neck relaxed.",
  Row: "Brace your trunk. Pull toward ribs and return slowly. Avoid twisting.",
  "Wall push-up":
    "Place hands on wall. Bend elbows and press away. Keep hips in line.",
  "Knee push-up":
    "Support yourself on knees and hands. Lower chest and press up without sagging.",
  "Push-up":
    "Brace from heels to head. Lower chest then press up. Avoid flaring elbows.",
  "Shoulder tap":
    "From all fours, touch opposite shoulder. Avoid hip rotation.",
};
export function session(p: Profile, f: number, easy: boolean) {
  const light =
    easy || p.phase === "Competition week" || p.level === "Beginner";
  const push = light
    ? "Wall push-up"
    : p.level === "Intermediate" || p.weight > 95
      ? "Knee push-up"
      : "Push-up";
  const names = [
    ["Squat", "Reverse lunge", "Glute bridge", "Calf raise"],
    [
      p.gear === "Bodyweight" ? "Prone W" : "Row",
      "Wall slide",
      "Bird dog",
      "Shoulder tap",
    ],
    ["Dead bug", "Bird dog", "Shoulder tap", "Glute bridge"],
    [push, "Wall slide", "Shoulder tap", "Prone W"],
    [],
  ][f].slice(0, easy ? 2 : 4);
  const sets = easy
    ? 1
    : light || p.phase === "In-season"
      ? 2
      : p.level === "Advanced"
        ? 4
        : 3;
  return names.map((name) => ({
    name,
    sets,
    reps: light ? 6 : p.goal === "Muscle gain" ? 12 : 8,
    kg:
      !light &&
      ["Full gym", "Dumbbells"].includes(p.gear) &&
      ["Squat", "Row"].includes(name)
        ? Math.floor((p.weight * 0.08 * 175) / p.height)
        : 0,
  }));
}
