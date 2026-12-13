"use client";
import { useState } from "react";
import Crossfade from "./Crossfade";
import Link from "next/link";
import { intro, sports } from "@/lib/landingData";
import SportChips from "./SportChips";
import PhonePreview from "./PhonePreview";
import PlanLink from "./PlanLink";
import Beginner from "./scenes/Beginner";
import Bodybuilding from "./scenes/Bodybuilding";
import Swimming from "./scenes/Swimming";
import Basketball from "./scenes/Basketball";
import Running from "./scenes/Running";
import Football from "./scenes/Football";
import Volleyball from "./scenes/Volleyball";
import Boxing from "./scenes/Boxing";
const scenes = [
  Beginner,
  Bodybuilding,
  Swimming,
  Basketball,
  Running,
  Football,
  Volleyball,
  Boxing,
];
export default function Hero() {
  const [selected, choose] = useState(0),
    [easy, setEasy] = useState(false);
  return (
    <section id="hero" className="lpWrap heroLayout" aria-labelledby="pitch">
      <Crossfade className="scenery" value={selected}>
        {(i) => {
          const Scene = scenes[i];
          return <Scene alt={sports[i].alt} />;
        }}
      </Crossfade>
      <div className="pitch">
        <h1 id="pitch">
          <span>{intro.title.split(" ")[0]}</span>
          {intro.title.slice(intro.title.indexOf(" "))}
        </h1>
        <p>{intro.subtitle}</p>
        <Crossfade className="tagline" value={selected}>
          {(i) => sports[i].line}
        </Crossfade>
      </div>
      <SportChips selected={selected} choose={choose} />
      <PhonePreview
        selected={selected}
        easy={easy}
        toggle={() => setEasy(!easy)}
      />
      <div className="heroActions">
        <div>
          <PlanLink />
          <Link prefetch={false} href="/login">
            I already have an account
          </Link>
        </div>
        <p>{intro.trust}</p>
      </div>
    </section>
  );
}
