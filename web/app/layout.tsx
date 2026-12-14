import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
const dm = DM_Sans({ subsets: ["latin"], variable: "--dm" });
const inter = Inter({ subsets: ["latin"], variable: "--inter" });
export const metadata = {
  title: "SoarUp · Training and nutrition",
  description: "Train for your sport. Eat for your goal.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dm.variable + " " + inter.variable}>
      <body style={{ "--trail": `url(${process.env.NEXT_PUBLIC_BASE_PATH || ""}/trail.svg)` } as React.CSSProperties}>{children}</body>
    </html>
  );
}
