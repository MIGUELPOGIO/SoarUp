import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function PlanLink() {
  return (
    <Link prefetch={false} href="/signup" className="planLink">
      Build my plan
      <ArrowRight size={21} aria-hidden="true" />
    </Link>
  );
}
