"use client";
import { useEffect, useState } from "react";
import PlanLink from "./PlanLink";
export default function StickyCta() {
  const [visible, set] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero")!,
      end = document.getElementById("start")!;
    const update = () =>
      set(
        hero.getBoundingClientRect().bottom <= 0 &&
          end.getBoundingClientRect().top > window.innerHeight,
      );
    const observer = new IntersectionObserver(update);
    observer.observe(hero);
    observer.observe(end);
    update();
    return () => observer.disconnect();
  }, []);
  return visible ? (
    <div className="stickyPlan">
      <PlanLink />
    </div>
  ) : null;
}
