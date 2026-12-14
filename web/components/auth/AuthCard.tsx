import Image from "next/image";
﻿import Link from "next/link";
export default function AuthCard({
  title,
  children,
  cover = false,
}: {
  title: string;
  children: React.ReactNode;
  cover?: boolean;
}) {
  return (
    <main className="auth flex min-h-dvh flex-col items-center justify-center bg-bone text-ink">
      <div className="shell">
        <Link className="wordmark" href="/" aria-label="SoarUp home">
          <Image src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/soarup.png"} alt="SoarUp" width={168} height={56} unoptimized loading="eager" />
        </Link>
        <section className="panel bg-surface border-edge">
          {cover && <div className="cover" aria-hidden="true" />}
          <div className="inside">
            <h1>{title}</h1>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
