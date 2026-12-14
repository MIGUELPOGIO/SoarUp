"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  House,
  CalendarDays,
  ChartNoAxesColumn,
  Users,
  Utensils,
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Dumbbell,
  Clock3,
  Flame,
  HeartPulse,
  Droplets,
  Check,
  Plus,
  X,
  Activity,
  GripVertical,
  Footprints,
  UserRound,
  Settings2,
} from "lucide-react";
import { plan, move, focus, session, nutrition, sports, cues } from "../engine";
import { date, offset, Day, useJournal } from "../store";
import { ProfileForm, Results } from "../profile";
import { download } from "../account";
import { getCurrentUser, signOut, type User } from "@/lib/mockAuth";
import { useAction } from "@/components/auth/useAction";
const tabs = ["Today", "Calendar", "Nutrition", "Progress", "Team"];
const icons = [House, CalendarDays, Utensils, ChartNoAxesColumn, Users];
const foods: Record<string, number> = {
  "Chicken adobo · 1 cup": 340,
  "Sinigang · 1 bowl": 210,
  "Tapsilog · 1 plate": 650,
  "Rice · 1 cup": 205,
  "Banana · medium": 105,
  "Custom meal": 0,
};
const metrics = [
  "Weight (kg)",
  "Waist (cm)",
  "Chest (cm)",
  "Hips (cm)",
  "Vertical jump (cm)",
  "Sprint (s)",
  "Swim (s)",
  "Split (s)",
  "Free throws (%)",
  "Estimated 1RM (kg)",
];
function Ring({
  value,
  green = false,
  children,
}: {
  value: number;
  green?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={green ? "progress-ring green" : "progress-ring"}>
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="34" />
        <circle
          cx="40"
          cy="40"
          r="34"
          pathLength="100"
          strokeDasharray={Math.min(100, value) + " 100"}
        />
      </svg>
      {children}
    </div>
  );
}
export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const refresh = () => {
      try {
        const current = getCurrentUser();
        if (current) {
          setUser(current);
          return;
        }
      } catch {
        /* Return to login if site storage is unavailable. */
      }
      setUser(null);
      window.location.replace((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/login/");
    };
    queueMicrotask(refresh);
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return user ? (
    <Dashboard key={user.email} user={user} />
  ) : (
    <main role="status">Checking your session...</main>
  );
}
function Dashboard({ user }: { user: User }) {
  const action = useAction();
  const logout = (
    <>
      <button
        disabled={!!action.busy}
        onClick={() => action.run("logout", signOut, "/login")}
      >
        {action.busy ? "Signing out..." : "Sign out"}
      </button>
      {action.error && <p role="alert">{action.error}</p>}
    </>
  );
  const account = useJournal(user),
    { data: d, save, id, status } = account;
  const [tab, go] = useState(0),
    [modal, open] = useState(""),
    [day, select] = useState<Date>(),
    [metric, choose] = useState(metrics[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
  }, [modal]);
  useEffect(() => {
    if (d && !d.ready && !modal) queueMicrotask(() => open("Set up profile"));
  }, [d, modal]);
  useEffect(() => {
    if (!d?.time) return;
    const timer = setInterval(() => {
      const now = new Date(),
        tomorrow = offset(now, 1),
        i = (tomorrow.getDay() + 6) % 7;
      const f = (d.weeks[date(offset(tomorrow, -i))] || plan(d.profile))[i];
      const key = id + "-reminder";
      if (
        (f !== 4 || d.rest) &&
        ((now.toTimeString().slice(0, 5) === d.time &&
          localStorage[key] !== date()) ||
          +localStorage[key] <= Date.now())
      ) {
        localStorage[key] = date();
        const message =
          "Tomorrow · " +
          focus[f] +
          " — " +
          (sports[d.profile.sport][1][f] || "Recover and recharge.");
        if ("Notification" in window && Notification.permission === "granted")
          try {
            new Notification(message);
          } catch {}
        if (confirm(message + " Snooze for 10 minutes?"))
          localStorage[key] = String(Date.now() + 600000);
      }
    }, 15000);
    return () => clearInterval(timer);
  }, [d, id]);
  if (!d)
    return (
      <main>
        {status || "Opening SoarUp…"}
        {status && logout}
      </main>
    );
  const now = new Date(),
    selected = day || now,
    key = date(selected),
    index = (selected.getDay() + 6) % 7,
    start = offset(selected, -index),
    week = date(start);
  const p = d.profile,
    w = d.weeks[week] || plan(p),
    v: Day = d.days[key] || {},
    f = v.focus ?? w[index],
    rest = f === 4;
  const why =
    sports[p.sport][1][f] ||
    "Give your muscles time to recover before your next session.";
  const days = w.map((_, i) => offset(start, i));
  const logs = v.logs || [],
    meals = v.meals || [],
    check = v.check,
    score = check
      ? Math.round(
          (Math.min(8, check[0]) / 8 +
            (5 - check[1]) / 4 +
            (check[2] - 1) / 4 +
            (5 - check[3]) / 4) *
            25,
        )
      : 0;
  const type =
    v.type ||
    (rest
      ? "Rest"
      : p.phase === "Competition week"
        ? "Competition"
        : "Training");
  const minutes = days.reduce(
    (sum, a) =>
      sum + (d.days[date(a)]?.logs || []).reduce((s, l) => s + l.time / 60, 0),
    0,
  );
  const n = nutrition(p, type, minutes),
    kcal = meals.reduce((s, m) => s + m.kcal, 0);
  const exercises = session(p, f, !!v.easy),
    total = exercises.reduce((s, x) => s + x.sets, 0);
  const progress = v.done
    ? 100
    : total
      ? Math.min(100, Math.round((100 * logs.length) / total))
      : 0;
  const patch = (changes: Day) =>
    save({ days: { ...d.days, [key]: { ...v, ...changes } } });
  function schedule(next?: number[]) {
    if (
      !next ||
      next.length !== 7 ||
      next.some(
        (x, i) =>
          !Number.isInteger(x) ||
          x < 0 ||
          x > 4 ||
          (x !== 4 && x === next[(i + 1) % 7]),
      )
    )
      return alert("Allow a recovery day between matching sessions.");
    if (
      next.some(
        (x, i) => x !== w[i] && d!.days[date(days[i])]?.focus !== undefined,
      )
    )
      return alert("Logged sessions stay on their original day.");
    save({ weeks: { ...d!.weeks, [week]: next } });
  }
  const navigate = (i: number) => {
    go(i);
    open("");
    if (!i) select(undefined);
    window.scrollTo(0, 0);
  };
  const startWorkout = () => open(rest ? "Recovery" : focus[f]);
  const history = d.metrics
    .filter((x) => x.name === metric)
    .sort((a, b) => a.date.localeCompare(b.date));
  const values = history.map((x) => x.value);
  const improvements = metrics.slice(4).flatMap((name) => {
    const best = name.includes("(s)") ? Math.min : Math.max;
    const records = d.metrics.filter((x) => x.name === name);
    const weeklyBest = (startDay: Date) =>
      best(
        ...records
          .filter(
            (x) =>
              x.date >= date(startDay) && x.date < date(offset(startDay, 7)),
          )
          .map((x) => x.value),
      );
    const before = weeklyBest(offset(start, -7));
    const current = weeklyBest(start);
    if (
      !Number.isFinite(before + current) ||
      current === before ||
      best(before, current) !== current
    )
      return [];
    return [name + " improved from " + before + " to " + current + "."];
  });
  const trained = Object.keys(d.days).filter((k) => d.days[k].done);
  let streak = 0;
  for (let i = 0; i < 370; i++) {
    const a = offset(now, -i),
      j = (a.getDay() + 6) % 7;
    if (d.days[date(a)]?.done) streak++;
    else if (i && (d.weeks[date(offset(a, -j))] || plan(p))[j] !== 4) break;
  }
  const dateTitle = selected.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const picker = (
    <div className="picker">
      <button
        aria-label="Previous week"
        onClick={() => select(offset(selected, -7))}
      >
        <ChevronLeft />
      </button>
      {days.map((a, i) => (
        <button
          className={i === index ? "active" : ""}
          key={i}
          onClick={() => select(a)}
        >
          <span>{a.toLocaleDateString("en", { weekday: "short" })}</span>
          <b>{a.getDate()}</b>
          <i
            className={
              w[i] === 4 ? "off" : d.days[date(a)]?.done ? "complete" : ""
            }
          />
        </button>
      ))}
      <button
        aria-label="Next week"
        onClick={() => select(offset(selected, 7))}
      >
        <ChevronRight />
      </button>
    </div>
  );
  const mealCard = (
    <section>
      <div className="row">
        <h2>
          <Utensils /> Meals
        </h2>
        <button className="link" onClick={() => open("Log meal")}>
          <Plus /> Log meal
        </button>
      </div>
      <h3 className="stat">
        {kcal.toLocaleString()}{" "}
        <small>{p.age >= 18 ? " / " + n.kcal.toLocaleString() : ""} kcal</small>
      </h3>
      {p.age >= 18 && <progress value={kcal} max={n.kcal} />}
      {meals.map((m, i) => (
        <div key={i} className="line">
          <span>
            {m.photo && (
              <a href={m.photo} download="meal.jpg">
                Photo{" "}
              </a>
            )}
            {m.name}
          </span>
          <button
            onClick={() => {
              const edit = prompt("Calories · clear to remove", String(m.kcal));
              if (edit !== null && +edit >= 0)
                patch({
                  meals: edit
                    ? meals.map((x, j) => (i === j ? { ...x, kcal: +edit } : x))
                    : meals.filter((_, j) => i !== j),
                });
            }}
          >
            {m.kcal} kcal
          </button>
        </div>
      ))}
      <div className="line">
        <span>
          <Droplets /> Water · {(v.water || 0) * 250} ml
        </span>
        <button onClick={() => patch({ water: (v.water || 0) + 1 })}>
          + 250 ml
        </button>
      </div>
    </section>
  );
  return (
    <>
      <header>
        <div className="bar">
          <button className="brand" onClick={() => navigate(0)}>
            <Image src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/soarup.png"} alt="SoarUp" width={126} height={42} unoptimized loading="eager" />
          </button>
          <nav>
            {tabs.map((t, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={t}
                  className={tab === i ? "current" : ""}
                  onClick={() => navigate(i)}
                >
                  <Icon />
                  {t}
                </button>
              );
            })}
          </nav>
          <div className="tools">
            <button aria-label="Reminders" onClick={() => open("Reminders")}>
              <Bell />
            </button>
            <button onClick={() => open("Profile")} aria-label="Profile">
              <b className="avatar">
                {p.name
                  .split(" ")
                  .map((s) => s[0])
                  .slice(0, 2)}
              </b>
              <ChevronDown />
            </button>
          </div>
        </div>
      </header>
      <main>
        <div className="row intro">
          <div>
            <p className="date">{dateTitle}</p>
            <h1>
              {tab
                ? tabs[tab]
                : key === date()
                  ? "Good " +
                    (now.getHours() < 12
                      ? "morning"
                      : now.getHours() < 18
                        ? "afternoon"
                        : "evening") +
                    ", " +
                    p.name.split(" ")[0]
                  : dateTitle.split(",")[0]}
            </h1>
          </div>
          <button className="pill" onClick={() => open("Profile")}>
            <Footprints />
            {p.sport} · {p.event}
            <ChevronDown />
          </button>
        </div>
        {tab === 0 && (
          <div className="grid">
            <div className="stack">
              {picker}
              <section className="hero">
                <div className="eyebrow">
                  <Dumbbell />
                  {key === date() ? "Today’s" : "Planned"} session
                </div>
                <h2>{focus[f]}</h2>
                <p>{why}</p>
                {!rest && (
                  <div className="meta">
                    <Clock3 />{" "}
                    <span
                      className="duration"
                      aria-label={`${v.easy ? 15 : total * 3 + 9} minutes`}
                    >
                      {v.easy ? 15 : total * 3 + 9}:00
                    </span>{" "}
                    <span>·</span>
                    <Activity />
                    {exercises.length} exercises
                  </div>
                )}
                <button className="primary" onClick={startWorkout}>
                  {rest
                    ? "View recovery"
                    : v.done
                      ? "Review workout"
                      : logs.length
                        ? "Resume workout"
                        : "Start workout"}
                  <ArrowRight />
                </button>
              </section>
              {mealCard}
            </div>
            <div className="stack">
              <section>
                <div className="row">
                  <h2>Daily progress</h2>
                  <button aria-label="View progress" onClick={() => go(3)}>
                    <ArrowRight />
                  </button>
                </div>
                <div className="rings">
                  <div>
                    <Ring value={progress}>
                      <Dumbbell />
                    </Ring>
                    <strong>{rest ? "Rest" : progress + "%"}</strong>Workout
                  </div>
                  <div>
                    <Ring value={p.age >= 18 ? (100 * kcal) / n.kcal : 0}>
                      <Flame />
                    </Ring>
                    <strong>
                      {p.age >= 18
                        ? Math.round((100 * kcal) / n.kcal) + "%"
                        : kcal}
                    </strong>
                    Nutrition
                  </div>
                  <div>
                    <Ring green value={score}>
                      <HeartPulse />
                    </Ring>
                    <strong>{check ? score + "%" : "—"}</strong>Readiness
                  </div>
                </div>
              </section>
              <section>
                <div className="row">
                  <h2>
                    <HeartPulse /> Readiness
                  </h2>
                  <button className="link" onClick={() => open("Check-in")}>
                    {check ? "Edit" : "Check in"}
                  </button>
                </div>
                {check ? (
                  ["Sleep", "Soreness", "Energy", "Stress"].map((a, i) => (
                    <div className="line" key={a}>
                      {a}
                      <strong>
                        {check[i]}
                        {i ? " / 5" : " h"}
                      </strong>
                    </div>
                  ))
                ) : (
                  <p>How are you feeling before training?</p>
                )}
                {!rest && (
                  <button
                    className="soft"
                    onClick={() => patch({ easy: !v.easy })}
                  >
                    <Settings2 />
                    {v.easy
                      ? "Return to full workout"
                      : "Try a lighter session"}
                  </button>
                )}
              </section>
              <section>
                <h2>
                  <CalendarDays /> This week
                </h2>
                <h3 className="stat">
                  {days.filter((a) => d.days[date(a)]?.done).length} /{" "}
                  {w.filter((x) => x !== 4).length}{" "}
                  <small>sessions complete</small>
                </h3>
                <button className="link" onClick={() => go(1)}>
                  View training calendar <ArrowRight />
                </button>
              </section>
            </div>
          </div>
        )}
        {tab === 1 && (
          <div className="stack">
            {picker}
            <section>
              <div className="row">
                <h2>Weekly plan</h2>
                <button onClick={() => open("Reminders")}>
                  <Bell /> Reminders
                </button>
              </div>
              <p>
                Drag a session or use Move. Matching sessions need a recovery
                day between them.
              </p>
              {days.map((a, i) => (
                <div
                  key={i}
                  className="line calendar"
                  draggable
                  onDragStart={(e) =>
                    e.dataTransfer.setData("text/plain", String(i))
                  }
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const j = +e.dataTransfer.getData("text/plain");
                    if (w[j] !== undefined) schedule(move(w, j, i));
                  }}
                >
                  <button
                    onClick={() => {
                      select(a);
                      go(0);
                    }}
                  >
                    <GripVertical />
                    {a.toLocaleDateString("en", {
                      weekday: "short",
                      day: "numeric",
                    })}
                  </button>
                  <select
                    aria-label="Focus"
                    value={w[i]}
                    onChange={(e) =>
                      schedule(w.map((x, j) => (j === i ? +e.target.value : x)))
                    }
                  >
                    {focus.map((s, j) => (
                      <option value={j} key={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Move"
                    value=""
                    onChange={(e) => schedule(move(w, i, +e.target.value))}
                  >
                    <option disabled value="">
                      Move
                    </option>
                    {days.map((a, j) => (
                      <option key={j} value={j}>
                        {a.toLocaleDateString("en", { weekday: "short" })}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              <button
                onClick={() =>
                  download(
                    "soarup.ics",
                    [
                      "BEGIN:VCALENDAR",
                      "VERSION:2.0",
                      "PRODID:-//SoarUp//Training//EN",
                      ...days.flatMap((a, i) =>
                        w[i] === 4 && !d.rest
                          ? []
                          : [
                              "BEGIN:VEVENT",
                              "UID:" + date(a) + "@stride",
                              "DTSTAMP:" +
                                new Date()
                                  .toISOString()
                                  .replace(/[-:]/g, "")
                                  .slice(0, 15) +
                                "Z",
                              "DTSTART;VALUE=DATE:" +
                                date(a).replaceAll("-", ""),
                              "SUMMARY:" + focus[w[i]],
                              "END:VEVENT",
                            ],
                      ),
                      "END:VCALENDAR",
                    ].join("\r\n"),
                    "text/calendar",
                  )
                }
              >
                Export week · Apple / Google
              </button>
            </section>
          </div>
        )}
        {tab === 2 && (
          <div className="grid">
            <section>
              <select
                value={type}
                onChange={(e) => patch({ type: e.target.value })}
              >
                {["Rest", "Training", "Competition"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <Results p={p} type={type} minutes={minutes} />
            </section>
            <div className="stack">
              {mealCard}
              <section>
                <h2>Meal planning</h2>
                <p>Diet and allergies · {p.diet}</p>
                <p>
                  Before training, choose familiar carbohydrate foods.
                  Afterward, pair protein with carbohydrates. Check all
                  ingredients against your restrictions.
                </p>
              </section>
            </div>
          </div>
        )}
        {tab === 3 && (
          <section>
            <h2>
              {streak} session streak · {trained.length} workouts{" "}
              {trained.length >= 5 ? "🏅" : ""}
            </h2>
            <h3>What improved this week?</h3>
            <p>
              {improvements.join(" ") ||
                "No new weekly best yet. Log the same performance test in consecutive weeks to compare."}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const value = Number(
                  new FormData(e.currentTarget).get("value"),
                );
                save({
                  metrics: [...d.metrics, { name: metric, value, date: key }],
                  ...(metric === metrics[0]
                    ? { profile: { ...p, weight: value } }
                    : {}),
                });
              }}
            >
              <select value={metric} onChange={(e) => choose(e.target.value)}>
                {metrics.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <input
                aria-label="Measurement"
                name="value"
                required
                type="number"
                min={metric === metrics[0] ? 30 : 0}
                max={
                  metric === metrics[0]
                    ? 300
                    : metric.includes("%")
                      ? 100
                      : 9999
                }
                step="any"
              />
              <button>Log measurement</button>
            </form>
            {history.length > 0 && (
              <h3>
                {metrics.indexOf(metric) >= 4
                  ? "Personal best · " +
                    (metric.includes("(s)")
                      ? Math.min(...values)
                      : Math.max(...values))
                  : "Latest · " + values.at(-1)}
              </h3>
            )}
            {history.map((x, i) => (
              <div className="line" key={i}>
                {x.date}
                <progress max={Math.max(...values, 1)} value={x.value} />
                {x.value}
              </div>
            ))}
          </section>
        )}
        {tab === 4 && (
          <section>
            <h2>{user.role === "coach" ? "My athletes" : "My coach"}</h2>
            <p>
              Team invitations and shared programs will be available when
              account syncing is connected.
            </p>
          </section>
        )}
        <footer>
          <button onClick={() => open("Account")}>
            <UserRound />
            {user.name} &middot; Account
          </button>
          Training and nutrition estimates are not medical advice. See a doctor
          for injuries or pain.
        </footer>
      </main>
      <dialog ref={dialog} onCancel={() => open("")}>
        <div key={modal}>
          <div className="row">
            <h2>{modal}</h2>
            {!d.ready && (
              <div>
                <button
                  onClick={() => {
                    if (save({ ready: true })) open("");
                  }}
                >
                  Explore first
                </button>
                {logout}
              </div>
            )}
            {d.ready && (
              <button aria-label="Close" onClick={() => open("")}>
                <X />
              </button>
            )}
          </div>
          {modal === "Profile" && (
            <>
              <button onClick={() => open("Set up profile")}>
                Edit profile
              </button>
              <button onClick={() => open("Results")}>My results</button>
              <button onClick={() => open("Account")}>Account & privacy</button>
              {logout}
              <p>
                {p.level} · {p.phase} · {p.days} days/week
              </p>
              {id === "demo" && (
                <button
                  className="primary"
                  onClick={() => {
                    if (
                      confirm(
                        "Replace the local journal and sample data with a new profile?",
                      )
                    ) {
                      save({ ready: false, days: {}, weeks: {}, metrics: [] });
                      open("Set up profile");
                    }
                  }}
                >
                  Start fresh
                </button>
              )}
            </>
          )}
          {modal === "Account" && (
            <>
              <h3>
                {user.name} &middot; {user.role}
              </h3>
              <p>{user.email}</p>
              <p>
                This prototype stores your journal in this browser only. Use a
                private device.
              </p>
              <button
                onClick={() => download("soarup.json", JSON.stringify(d))}
              >
                Export journal
              </button>
              <button
                onClick={() => {
                  if (
                    confirm("Clear your local journal? Your login will remain.")
                  ) {
                    localStorage.removeItem(account.storage);
                    location.reload();
                  }
                }}
              >
                Delete journal
              </button>
              {logout}
            </>
          )}
          {modal === "Set up profile" && (
            <>
              {!d.ready && (
                <p>
                  Welcome, {user.name}. Adjust the sample values to personalize
                  your plan, or explore first and edit them later in Profile.
                </p>
              )}
              <ProfileForm
                initial={p}
                submit={(profile) => {
                  if (
                    save({
                      profile,
                      weeks: {},
                      ready: true,
                      metrics: [
                        ...d.metrics,
                        {
                          name: metrics[0],
                          date: date(),
                          value: profile.weight,
                        },
                      ],
                    })
                  )
                    open("Results");
                }}
              />
            </>
          )}
          {modal === "Results" && (
            <>
              <Results p={p} type={type} minutes={minutes} />
              <button className="primary" onClick={() => navigate(1)}>
                View my plan
              </button>
            </>
          )}
          {modal === "Recovery" && <p>{why}</p>}
          {modal === "Reminders" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                save({
                  time: String(form.get("time")),
                  rest: form.has("rest"),
                });
                if ("Notification" in window)
                  Notification.requestPermission().catch(() => {});
                open("");
              }}
            >
              <p>
                Tomorrow’s session alert while SoarUp is open. Clear time to
                disable.
              </p>
              <input name="time" type="time" defaultValue={d.time} />
              <label>
                <input name="rest" type="checkbox" defaultChecked={d.rest} />{" "}
                Include rest days
              </label>
              <button>Save reminders</button>
            </form>
          )}
          {modal === "Check-in" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const a = Array.from(
                  new FormData(e.currentTarget).values(),
                  Number,
                );
                const easy = a[0] < 6 || a[1] >= 4 || a[2] <= 2 || a[3] >= 4;
                patch({
                  check: a,
                  easy:
                    easy && confirm("Try a shorter, lighter session today?"),
                });
                open("");
              }}
            >
              {["Sleep (hours)", "Soreness", "Energy", "Stress"].map((s, i) => (
                <label key={s}>
                  {s}
                  <select name={s} defaultValue={(check || [8, 2, 4, 2])[i]}>
                    {Array.from({ length: i ? 5 : 17 }, (_, j) => (
                      <option key={j}>{j + (i ? 1 : 0)}</option>
                    ))}
                  </select>
                </label>
              ))}
              <p>1 is low and 5 is high.</p>
              <button>Save check-in</button>
            </form>
          )}
          {modal === "Log meal" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget),
                  file = form.get("photo") as File;
                let photo = "";
                if (file.size) {
                  if (file.size > 500000)
                    return alert("Choose a photo under 500 KB.");
                  photo = await new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result));
                    reader.readAsDataURL(file);
                  });
                }
                patch({
                  meals: [
                    ...meals,
                    {
                      name: String(form.get("name")),
                      kcal: Number(form.get("kcal")),
                      photo,
                    },
                  ],
                });
                open("");
              }}
            >
              <label>
                Filipino foods · estimated portions
                <select
                  onChange={(e) => {
                    const form = e.target.form!;
                    (
                      form.elements.namedItem("name") as HTMLInputElement
                    ).value = e.target.value;
                    (
                      form.elements.namedItem("kcal") as HTMLInputElement
                    ).value = String(foods[e.target.value]);
                  }}
                >
                  {Object.keys(foods).map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Meal
                <input
                  name="name"
                  defaultValue={Object.keys(foods)[0]}
                  required
                />
              </label>
              <label>
                Calories
                <input
                  type="number"
                  min="0"
                  name="kcal"
                  defaultValue="340"
                  required
                />
              </label>
              <input type="file" accept="image/jpeg,image/png" name="photo" />
              <button>Save meal</button>
            </form>
          )}
          {modal === focus[f] && (
            <>
              <p>
                {why} · {p.event} · {p.gear}
              </p>
              {p.injury.toLowerCase() !== "none" ? (
                <p>Consult a doctor about your limitations before training.</p>
              ) : (
                <>
                  {exercises.map((x) => {
                    const count = logs.filter((l) => l.name === x.name).length,
                      prev = Object.entries(d.days)
                        .filter(([k]) => k < key)
                        .sort()
                        .reverse()
                        .flatMap(([, a]) => a.logs || [])
                        .find((l) => l.name === x.name);
                    return (
                      <form
                        key={x.name}
                        onSubmit={(e) => {
                          e.preventDefault();
                          const a = new FormData(e.currentTarget);
                          patch({
                            focus: f,
                            logs: [
                              ...logs,
                              {
                                name: x.name,
                                reps: Number(a.get("reps")),
                                kg:
                                  Number(a.get("load")) /
                                  (p.imperial ? 2.20462 : 1),
                                time: Number(a.get("seconds")),
                                distance: Number(a.get("meters")),
                                rpe: Number(a.get("RPE")),
                              },
                            ],
                          });
                        }}
                      >
                        <h3>
                          {x.name} · {count}/{x.sets}
                        </h3>
                        <details>
                          <summary>Form guide</summary>
                          <p>{cues[x.name]}</p>
                        </details>
                        {prev && (
                          <p>
                            Previous · {prev.reps} reps at {prev.kg.toFixed(1)}{" "}
                            kg.{" "}
                            {prev.rpe <= 7
                              ? "If comfortable, try one more rep."
                              : "Keep the same reps."}
                          </p>
                        )}
                        <div className="fields">
                          {["reps", "load", "seconds", "meters", "RPE"].map(
                            (s, i) => (
                              <label key={s}>
                                {i === 1 ? (p.imperial ? "lb" : "kg") : s}
                                <input
                                  name={s}
                                  type="number"
                                  required
                                  step="any"
                                  min={i === 4 ? 1 : 0}
                                  max={i === 4 ? 10 : 99999}
                                  defaultValue={
                                    [
                                      x.reps,
                                      Math.round(
                                        x.kg * (p.imperial ? 2.20462 : 1),
                                      ),
                                      0,
                                      0,
                                      6,
                                    ][i]
                                  }
                                />
                              </label>
                            ),
                          )}
                        </div>
                        <button
                          disabled={count >= x.sets || v.done}
                          className="soft"
                        >
                          <Check />
                          Log set
                        </button>
                      </form>
                    );
                  })}
                  <button
                    disabled={!logs.length || v.done}
                    className="primary"
                    onClick={() => {
                      patch({ done: true });
                      open("");
                    }}
                  >
                    {v.done ? "Completed" : "Finish workout"}
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
