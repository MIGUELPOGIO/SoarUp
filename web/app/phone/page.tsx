"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sendPhoneCode, verifyPhoneCode } from "@/lib/mockAuth";
import AuthCard from "@/components/auth/AuthCard";
import OtpInput from "@/components/auth/OtpInput";
import FormError from "@/components/auth/FormError";
import { useAction, Submit } from "@/components/auth/useAction";
export default function Phone() {
  const a = useAction();
  const [phone, change] = useState(""),
    [code, setCode] = useState(""),
    [sent, send] = useState(false),
    [seconds, tick] = useState(0);
  useEffect(() => {
    if (!seconds) return;
    const timer = setTimeout(() => tick(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  function request(id: string) {
    a.run(
      id,
      async () => {
        await sendPhoneCode(phone);
        send(true);
        tick(30);
        setCode("");
      },
      "",
    );
  }
  return (
    <AuthCard title={sent ? "Enter your code" : "Sign in by phone"}>
      <form
        onChange={a.clear}
        onSubmit={(e) => {
          e.preventDefault();
          if (sent) a.run("submit", () => verifyPhoneCode(code));
          else request("submit");
        }}
      >
        {sent ? (
          <>
            <p>
              Signing in with {phone}.{" "}
              <button
                type="button"
                className="textButton"
                onClick={() => {
                  send(false);
                  setCode("");
                  a.clear();
                }}
              >
                Change number
              </button>
            </p>
            <OtpInput value={code} change={setCode} />
            <p className="note">Demo code: 123456</p>
          </>
        ) : (
          <div>
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              type="tel"
              placeholder="+63 912 345 6789"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => change(e.target.value)}
            />
          </div>
        )}
        <FormError message={a.error} />
        <Submit
          busy={a.busy}
          disabled={sent ? code.length !== 6 : !phone.trim()}
        >
          {sent ? "Verify code" : "Send code"}
        </Submit>
        {sent && (
          <button
            type="button"
            className="textButton"
            disabled={!!seconds || !!a.busy}
            onClick={() => request("resend")}
          >
            {seconds
              ? "Resend in " + seconds + "s"
              : a.busy === "resend"
                ? "Sending…"
                : "Resend code"}
          </button>
        )}
      </form>
      <p className="switch">
        <Link href="/login">Back to sign in</Link>
      </p>
    </AuthCard>
  );
}
