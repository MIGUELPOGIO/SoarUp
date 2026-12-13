type Guide = {
  label: string;
  hint: string;
  options: string[];
};
const guides: Record<string, Guide> = {
  Bodybuilding: {
    label: "Muscle focus",
    hint: "New to lifting? Choose Balanced development to train your whole body. You don't need to compete or know a division.",
    options: [
      "Balanced development",
      "Chest & shoulders",
      "Back & lats",
      "Legs & glutes",
      "Core",
    ],
  },
  Running: {
    label: "Running distance",
    hint: "Choose Walk & jog if you're starting out. Pick a race distance only if you're training for one.",
    options: [
      "Walk & jog",
      "Recreational running",
      "Sprints",
      "5K",
      "10K",
      "Half marathon",
      "Marathon",
    ],
  },
  Swimming: {
    label: "Swim stroke or event",
    hint: "Choose General swimming while learning different strokes. If you race, you can enter your exact distance and stroke under Other.",
    options: [
      "General swimming",
      "Freestyle",
      "Backstroke",
      "Breaststroke",
      "Butterfly",
      "Individual medley",
      "Open water",
    ],
  },
  Basketball: {
    label: "Basketball position",
    hint: "Choose All positions if you're still learning the game or rotate between roles.",
    options: [
      "All positions",
      "Point guard",
      "Shooting guard",
      "Small forward",
      "Power forward",
      "Center",
    ],
  },
  Soccer: {
    label: "Soccer position",
    hint: "Choose All positions if you play in different parts of the field or haven't joined a team yet.",
    options: [
      "All positions",
      "Goalkeeper",
      "Defender",
      "Midfielder",
      "Winger",
      "Striker",
    ],
  },
  Volleyball: {
    label: "Volleyball position",
    hint: "Choose All positions if you're learning to serve, pass, set and hit before specializing.",
    options: [
      "All positions",
      "Setter",
      "Outside hitter",
      "Opposite hitter",
      "Middle blocker",
      "Libero",
      "Defensive specialist",
    ],
  },
  Boxing: {
    label: "Boxing focus",
    hint: "Choose Fundamentals to start with stance, footwork and basic punches. No fight experience needed.",
    options: [
      "Fundamentals",
      "Fitness boxing",
      "Technique",
      "Competitive boxing",
    ],
  },
  Fitness: {
    label: "Training focus",
    hint: "Choose Everyday fitness if you're building a routine. Choose Beginner lifting if you're learning to use weights.",
    options: [
      "Everyday fitness",
      "Beginner lifting",
      "Strength",
      "Endurance",
      "Mobility",
    ],
  },
};
export function guideFor(sport: string): Guide {
  return (
    guides[sport] ?? {
      label: "Training focus",
      hint: "Choose General training if you're unsure.",
      options: ["General training"],
    }
  );
}

// Older profiles could retain the running default after changing sports.
export function initialFocus(sport: string, event: string) {
  const guide = guideFor(sport);
  return !event.trim() || (sport !== "Running" && event === "5K")
    ? guide.options[0]
    : event;
}
