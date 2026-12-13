import "@fontsource-variable/dm-sans";
import "@fontsource-variable/inter";
import "./dashboard.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="dashboard">{children}</div>;
}
