import PlanLink from "./PlanLink";
export default function FinalCta() {
  return (
    <>
      <section id="start">
        <div className="lpWrap">
          <h2>Start your climb.</h2>
          <PlanLink />
        </div>
      </section>
      <footer className="lpWrap">
        <strong>SoarUp</strong>
        <a href="#terms">Terms</a>
        <a href="#privacy">Privacy</a>
      </footer>
    </>
  );
}
