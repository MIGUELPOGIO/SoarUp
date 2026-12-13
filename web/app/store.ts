import { journalId, type User } from "@/lib/mockAuth";
import { createClient } from "@supabase/supabase-js";
import { seed, plan, Profile } from "./engine";
import { useState, useEffect } from "react";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const db = url && key ? createClient(url, key) : null;
export function date(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function offset(d: Date, n: number) {
  const copy = new Date(d);
  copy.setDate(d.getDate() + n);
  return copy;
}
export type Day = {
  check?: number[];
  easy?: boolean;
  done?: boolean;
  logs?: {
    name: string;
    reps: number;
    kg: number;
    time: number;
    distance: number;
    rpe: number;
  }[];
  meals?: { name: string; kcal: number; photo?: string }[];
  type?: string;
  water?: number;
  focus?: number;
};
export type Journal = {
  profile: Profile;
  weeks: Record<string, number[]>;
  days: Record<string, Day>;
  metrics: { name: string; value: number; date: string }[];
  time: string;
  rest: boolean;
  ready: boolean;
};
function fresh(demo: boolean): Journal {
  const now = new Date(),
    i = (now.getDay() + 6) % 7,
    w = plan(seed);
  w.unshift(...w.splice(7 - i));
  return {
    profile: seed,
    weeks: demo ? { [date(offset(now, -i))]: w } : {},
    days: demo
      ? {
          [date()]: {
            check: [8, 2, 4, 2],
            water: 3,
            meals: [
              { name: "Oats & banana", kcal: 420 },
              { name: "Chicken adobo with rice", kcal: 615 },
            ],
          },
        }
      : {},
    metrics: [],
    time: "",
    rest: false,
    ready: demo,
  };
}
type Cache = { data: Journal; version: number; dirty: boolean };
export function useJournal(user: User) {
  const id = journalId(user),
    [cache, set] = useState<Cache>(),
    [status, statusSet] = useState("");
  const storage = "stride-" + id;
  useEffect(() => {
    if (!id) return;
    let live = true;
    async function read() {
      const raw = localStorage.getItem(storage);
      const c: Cache = raw
        ? JSON.parse(raw)
        : { data: fresh(id === "demo"), version: 0, dirty: false };
      if (!raw) c.data.profile = { ...seed, name: user.name };
      if (live) {
        localStorage.setItem(storage, JSON.stringify(c));
        set(c);
      }
    }
    read().catch(() => {
      if (live)
        statusSet(
          "Could not open your journal. Check browser storage and reload.",
        );
    });
    return () => {
      live = false;
    };
  }, [id, storage, user.name]);
  function save(patch: Partial<Journal>) {
    try {
      const current: Cache = JSON.parse(localStorage.getItem(storage)!);
      const next = {
        ...current,
        data: { ...current.data, ...patch },
        dirty: true,
      };
      localStorage.setItem(storage, JSON.stringify(next));
      set(next);
      return true;
    } catch {
      alert(
        "Storage full. Export your journal and free up space. This change was not saved.",
      );
      return false;
    }
  }
  return { data: cache?.data, save, id, status, storage };
}
