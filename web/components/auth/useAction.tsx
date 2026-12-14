"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
export function useAction() {
  const [busy, setBusy] = useState(""),
    [error, setError] = useState("");
  async function run(id: string, task: () => Promise<void>, to = "/dashboard") {
    if (busy) return;
    setBusy(id);
    setError("");
    try {
      await task();
      if (to) {
        // Drop cached forms and credentials at the session boundary.
        const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
        window.location.replace(base ? base + to + "/" : to);
        return;
      }
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Something went wrong. Try again.",
      );
    }
    setBusy("");
  }
  return { busy, error, run, clear: () => setError("") };
}
export function Submit({
  children,
  busy,
  disabled = false,
}: {
  children: React.ReactNode;
  busy: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={!!busy || disabled}
      className="action primaryAuth"
      aria-busy={busy === "submit"}
    >
      {busy === "submit" && (
        <LoaderCircle className="spin" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
