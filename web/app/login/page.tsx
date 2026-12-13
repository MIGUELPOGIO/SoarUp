"use client";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "@/lib/mockAuth";
import AuthCard from "@/components/auth/AuthCard";
import SocialButtons from "@/components/auth/SocialButtons";
import PasswordInput from "@/components/auth/PasswordInput";
import EmailInput, { validEmail } from "@/components/auth/EmailInput";
import FormError from "@/components/auth/FormError";
import { useAction, Submit } from "@/components/auth/useAction";
export default function Login() {
  const a = useAction();
  const [email, setEmail] = useState(""),
    [pw, setPw] = useState(""),
    [remember, setRemember] = useState(false);
  return (
    <AuthCard title="Welcome back">
      <SocialButtons action={a} />
      <form
        onChange={a.clear}
        onSubmit={(e) => {
          e.preventDefault();
          a.run("submit", () => signIn(email, pw, remember));
        }}
      >
        <EmailInput value={email} change={setEmail} />
        <PasswordInput value={pw} onChange={setPw} />
        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <Link href="/forgot-password">Forgot password?</Link>
        </div>
        <FormError message={a.error} />
        <Submit disabled={!validEmail(email) || !pw} busy={a.busy}>
          Sign in
        </Submit>
      </form>
      <p className="switch">
        New here? <Link href="/signup">Create an account</Link>
      </p>
    </AuthCard>
  );
}
