import { useEffect, useState } from "react";
import { db, Journal, date } from "./store";
import { focus, plan } from "./engine";
export function download(
  name: string,
  content: string,
  mime = "application/json",
) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type: mime }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}
type Props = { id: string; data: Journal; storage: string; status: string };
export function Account({ id, data, storage, status }: Props) {
  return (
    <>
      <h3>{id === "demo" ? "Local workspace" : "My account"}</h3>
      <p>{status}</p>
      {id === "demo" &&
        (!db ? (
          <p>
            Cloud accounts require Supabase configuration. This workspace stays
            on this device.
          </p>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const credentials = {
                email: String(f.get("email")),
                password: String(f.get("password")),
              };
              const { error, data } = f.get("signup")
                ? await db!.auth.signUp(credentials)
                : await db!.auth.signInWithPassword(credentials);
              if (error) alert(error.message);
              else if (!data.session) alert("Check your email to confirm.");
              else location.reload();
            }}
          >
            <label>
              Email
              <input required type="email" name="email" />
            </label>
            <label>
              Password
              <input required type="password" minLength={10} name="password" />
            </label>
            <button>Sign in</button>
            <button name="signup" value="yes">
              Create account
            </button>
            <button
              type="button"
              onClick={() => db!.auth.signInWithOAuth({ provider: "google" })}
            >
              Google
            </button>
          </form>
        ))}
      <h3>Privacy</h3>
      <p>
        Your profile, check-ins, photos and training history are stored in this
        browser. Signed-in journals also sync to Supabase. A coach you connect
        can read your entire journal until you revoke access. Use a private
        device. Local data stays separate when you sign in.
      </p>
      <button onClick={() => download("soarup.json", JSON.stringify(data))}>
        Export journal
      </button>
      {id !== "demo" && (
        <>
          <button
            onClick={async () => {
              if (confirm("Discard local changes and sign out?")) {
                localStorage.removeItem(storage);
                await db!.auth.signOut();
                location.reload();
              }
            }}
          >
            Sign out
          </button>
          <button
            onClick={() => {
              if (confirm("Discard local edits and reload cloud copy?")) {
                localStorage.removeItem(storage);
                location.reload();
              }
            }}
          >
            Reload cloud copy
          </button>
        </>
      )}
      <button
        onClick={async () => {
          if (!confirm("Permanently delete this workspace and its account?"))
            return;
          if (id !== "demo") {
            const { error } = await db!.rpc("delete_account");
            if (error) return alert(error.message);
            await db!.auth.signOut();
          }
          localStorage.removeItem(storage);
          location.reload();
        }}
      >
        Delete {id === "demo" ? "local data" : "account"}
      </button>
    </>
  );
}
export function Team({
  id,
  apply,
}: {
  id: string;
  apply: (w: number[]) => void;
}) {
  const [roster, list] = useState<{ id: string; data: Journal }[]>([]),
    [links, link] = useState<string[]>([]),
    [notes, inbox] = useState<
      { message: string; program: number[]; created: string; athlete: string }[]
    >([]);
  const [revision, refresh] = useState(0);
  useEffect(() => {
    if (!db || id === "demo") return;
    Promise.all([
      db.from("journals").select().neq("id", id),
      db.from("links").select().eq("athlete", id),
      db.from("notes").select().order("created", { ascending: false }),
    ]).then(([a, b, c]) => {
      list(a.data || []);
      link(b.data?.map((l) => l.coach) || []);
      inbox(c.data || []);
    });
  }, [id, revision]);
  if (id === "demo")
    return (
      <p>
        Sign in from Account to connect with a coach or manage athletes. Coaches
        share their ID and athletes approve access.
      </p>
    );
  return (
    <>
      <h3>My invitation ID</h3>
      <p>{id}</p>
      <button
        onClick={async () => {
          const coach = prompt(
            "Paste coach ID to share your full journal, including health details and meal photos.",
          );
          if (!coach) return;
          const { error } = await db!
            .from("links")
            .insert({ coach, athlete: id });
          if (error) alert(error.message);
          refresh(revision + 1);
        }}
      >
        Accept coach invite
      </button>
      {links.map((coach) => (
        <button
          key={coach}
          onClick={async () => {
            const { error } = await db!
              .from("links")
              .delete()
              .eq("coach", coach)
              .eq("athlete", id);
            if (error) alert(error.message);
            refresh(revision + 1);
          }}
        >
          Revoke {coach}
        </button>
      ))}
      <h3>My athletes · {roster.length}</h3>
      {roster.map(({ id, data: d }) => (
        <details key={id}>
          <summary>
            {d.profile.name} ·{" "}
            {d.days[date()]?.done ? "Trained" : "No completion today"}
          </summary>
          <p>
            {d.profile.sport} · Limitations {d.profile.injury} · Sleep /
            soreness / energy / stress{" "}
            {d.days[date()]?.check?.join(" / ") || "pending"}
          </p>
          <button
            onClick={() =>
              download(
                "progress.csv",
                "Date,Sets,Completed\n" +
                  Object.entries(d.days)
                    .map(([k, v]) =>
                      [
                        k.replace(/[^0-9-]/g, ""),
                        v.logs?.length || 0,
                        !!v.done,
                      ].join(","),
                    )
                    .join("\n"),
                "text/csv",
              )
            }
          >
            CSV report
          </button>
        </details>
      ))}
      {!!roster.length && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const { error } = await db!
              .from("notes")
              .insert(
                roster
                  .filter((a) => !f.get("to") || a.id === f.get("to"))
                  .map((a) => ({
                    athlete: a.id,
                    coach: id,
                    message: f.get("message"),
                    program: f.has("attach")
                      ? Array.from(
                          { length: 7 },
                          (_, i) => +String(f.get(String(i))),
                        )
                      : null,
                  })),
              );
            if (error) alert(error.message);
            else refresh(revision + 1);
          }}
        >
          <select name="to">
            <option value="">Whole roster</option>
            {roster.map((a) => (
              <option key={a.id} value={a.id}>
                {a.data.profile.name}
              </option>
            ))}
          </select>
          <input
            required
            name="message"
            placeholder="Session date and feedback"
          />
          <label>
            <input type="checkbox" name="attach" /> Attach weekly template
          </label>
          {plan(roster[0].data.profile).map((v, i) => (
            <label key={i}>
              {"Mon Tue Wed Thu Fri Sat Sun".split(" ")[i]}
              <select name={String(i)} defaultValue={v}>
                {focus.map((s, j) => (
                  <option value={j} key={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button>Send feedback</button>
        </form>
      )}
      <h3>Inbox</h3>
      {notes.map((n, i) => (
        <div className="line" key={i}>
          {n.created.slice(0, 10)} · {n.message}
          {n.athlete === id && Array.isArray(n.program) && (
            <button onClick={() => apply(n.program)}>Use plan</button>
          )}
        </div>
      ))}
    </>
  );
}
