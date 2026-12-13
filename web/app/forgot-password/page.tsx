"use client";
import Link from "next/link";
import { useState } from "react";
import { sendResetEmail } from "@/lib/mockAuth";
import AuthCard from "@/components/auth/AuthCard";
import EmailInput, { validEmail } from "@/components/auth/EmailInput";
import { useAction, Submit } from "@/components/auth/useAction";
export default function Forgot() {
  const a = useAction();
  const [email, change] = useState(""),
    [sent, done] = useState(false);
  return (
    <AuthCard title="Forgot password?">
      {sent ? (
        <p className="success" role="status">
          If that email exists, a reset link was sent
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            a.run(
              "submit",
              async () => {
                await sendResetEmail();
                done(true);
              },
              "",
            );
          }}
        >
          <p>Enter the email you used to join SoarUp.</p>
          <EmailInput value={email} change={change} />
          <Submit busy={a.busy} disabled={!validEmail(email)}>
            Send reset link
          </Submit>
        </form>
      )}
      <p className="switch">
        <Link href="/login">Back to sign in</Link>
      </p>
    </AuthCard>
  );
}
