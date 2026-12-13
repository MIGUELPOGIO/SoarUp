import { UsersRound } from "lucide-react";
export default function CoachBlock() {
  return (
    <section className="lpWrap coachBlock">
      <UsersRound size={48} aria-hidden="true" />
      <div>
        <h2>For coaches too</h2>
        <p>
          Manage your athletes, send weekly programs, and follow their training
          and recovery in one place.
        </p>
      </div>
    </section>
  );
}
