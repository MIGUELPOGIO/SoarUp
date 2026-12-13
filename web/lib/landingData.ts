export const intro = {
  title: "Rise in your sport.",
  subtitle:
    "Workouts, food, and recovery built around your sport, your body, and your goal.",
  greeting: "Good morning, Alex",
  date: "Monday, June 8",
  trust: "Free to start. Plans for 8 sports. Works for athletes and coaches.",
};
type Session = { title: string; focus: string; minutes: number; why: string };
export type Sport = {
  name: string;
  line: string;
  alt: string;
  readiness: number;
  recovery: number;
  meal: string;
  session: Session;
  light: Session;
};
export const sports: Sport[] = [
  {
    name: "Beginner",
    line: "Start where you are. Build a habit that sticks.",
    alt: "A first jog on a winding trail at sunrise",
    readiness: 84,
    recovery: 76,
    meal: "Chicken tinola with rice",
    session: {
      title: "Full-body foundations",
      focus: "Legs & core",
      minutes: 30,
      why: "Build balance and strength for your first runs.",
    },
    light: {
      title: "Walk & stretch",
      focus: "Hips & calves",
      minutes: 12,
      why: "A gentle walk keeps your routine going.",
    },
  },
  {
    name: "Bodybuilding",
    line: "Build the physique. Fuel it right.",
    alt: "A lifter pressing a barbell in front of a gym window",
    readiness: 88,
    recovery: 82,
    meal: "Beef adobo bowl",
    session: {
      title: "Push day",
      focus: "Chest & triceps",
      minutes: 55,
      why: "Build pressing strength with controlled reps.",
    },
    light: {
      title: "Light push circuit",
      focus: "Chest & arms",
      minutes: 20,
      why: "Practice the same movements with less load.",
    },
  },
  {
    name: "Swimming",
    line: "Stronger pull. Faster splits.",
    alt: "A freestyle swimmer under sunlight reflected in the pool",
    readiness: 91,
    recovery: 86,
    meal: "Teriyaki salmon bowl",
    session: {
      title: "Freestyle pull power",
      focus: "Back & lats",
      minutes: 45,
      why: "Build the pull that drives your stroke.",
    },
    light: {
      title: "Easy technique swim",
      focus: "Shoulders",
      minutes: 15,
      why: "Slow drills help you focus on a smooth catch.",
    },
  },
  {
    name: "Basketball",
    line: "Higher jumps. Quicker first step.",
    alt: "A basketball player rising for a layup in the morning sun",
    readiness: 87,
    recovery: 78,
    meal: "Chicken burrito bowl",
    session: {
      title: "Explosive takeoffs",
      focus: "Quads & glutes",
      minutes: 40,
      why: "Put more power into your first step and jump.",
    },
    light: {
      title: "Low-impact footwork",
      focus: "Feet & ankles",
      minutes: 15,
      why: "Practice quick changes of direction without jumps.",
    },
  },
  {
    name: "Running",
    line: "Go farther. Recover smarter.",
    alt: "A runner striding across a mountain ridge",
    readiness: 82,
    recovery: 74,
    meal: "Greek yogurt oats",
    session: {
      title: "Hill repeats",
      focus: "Legs & glutes",
      minutes: 35,
      why: "Build the leg drive to hold your pace uphill.",
    },
    light: {
      title: "Easy walk-run",
      focus: "Lower body",
      minutes: 15,
      why: "Short, relaxed intervals keep your stride smooth.",
    },
  },
  {
    name: "Football",
    line: "Win the sprint. Stay sharp all match.",
    alt: "A footballer striking a ball on a sunlit pitch",
    readiness: 89,
    recovery: 81,
    meal: "Pork sinigang with rice",
    session: {
      title: "Sprint & change pace",
      focus: "Legs & core",
      minutes: 45,
      why: "Accelerate past defenders and cut with control.",
    },
    light: {
      title: "Ball control drills",
      focus: "Feet & ankles",
      minutes: 15,
      why: "Keep your first touch sharp at walking pace.",
    },
  },
  {
    name: "Volleyball",
    line: "Reach higher. Land with control.",
    alt: "A volleyball player leaping to spike above a net",
    readiness: 86,
    recovery: 80,
    meal: "Chicken inasal with rice",
    session: {
      title: "Approach & jump",
      focus: "Glutes & calves",
      minutes: 40,
      why: "Turn approach speed into height at the net.",
    },
    light: {
      title: "Approach walk-through",
      focus: "Hips & feet",
      minutes: 12,
      why: "Rehearse your approach rhythm without jumping.",
    },
  },
  {
    name: "Boxing",
    line: "Stay light on your feet. Hit with purpose.",
    alt: "A boxer training with a heavy bag at sunrise",
    readiness: 83,
    recovery: 72,
    meal: "Tuna and avocado wrap",
    session: {
      title: "Rotation & footwork",
      focus: "Core & hips",
      minutes: 35,
      why: "Connect your footwork to each punch.",
    },
    light: {
      title: "Easy shadowboxing",
      focus: "Shoulders & core",
      minutes: 10,
      why: "Keep your timing sharp with relaxed rounds.",
    },
  },
];
export const meals = [
  "Adobo bowl",
  "Sinigang",
  "Burrito bowl",
  "Greek yogurt oats",
  "Teriyaki salmon",
];
export const steps = [
  "Tell us your sport and body.",
  "Get your weekly plan and food targets.",
  "Train, check in, and adjust on bad days.",
];
export const levels = [
  [
    "Beginners",
    "Simple guided sessions and streaks that let you take planned rest days.",
  ],
  [
    "Bodybuilders",
    "Training splits, macro targets, and progressive overload built into your week.",
  ],
  [
    "Athletes",
    "Sport-specific training, game-day nutrition, and daily readiness checks.",
  ],
];
