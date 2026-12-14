import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import LevelCards from "@/components/landing/LevelCards";
import FoodStrip from "@/components/landing/FoodStrip";
import CoachBlock from "@/components/landing/CoachBlock";
import FinalCta from "@/components/landing/FinalCta";
import StickyCta from "@/components/landing/StickyCta";
import "./landing.css";

export default function Landing() {
  return (
    <div className="landing">
      <header className="lpWrap">
        <Link prefetch={false} href="/" aria-label="SoarUp home">
          <Image
            src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/brand/soarup-horizontal.svg"}
            width={144}
            height={48}
            alt="SoarUp"
            unoptimized
            loading="eager"
          />
        </Link>
        <Link prefetch={false} href="/login">
          Sign in
        </Link>
      </header>
      <main>
        <Hero />
        <HowItWorks />
        <LevelCards />
        <FoodStrip />
        <CoachBlock />
      </main>
      <FinalCta />
      <StickyCta />
    </div>
  );
}
