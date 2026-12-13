"use client";
import Link from "next/link";
import { useState } from "react";
import { Dumbbell, ClipboardList } from "lucide-react";
import { signUp, type Role } from "@/lib/mockAuth";
import AuthCard from "@/components/auth/AuthCard";
import SocialButtons from "@/components/auth/SocialButtons";
import PasswordInput from "@/components/auth/PasswordInput";
import PasswordStrength from "@/components/auth/PasswordStrength";
import EmailInput, { validEmail } from "@/components/auth/EmailInput";
import FormError from "@/components/auth/FormError";
import { useAction, Submit } from "@/components/auth/useAction";
export default function Signup() {
  const a = useAction();
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [pw, setPw] = useState(""),
    [confirm, setConfirm] = useState(""),
    [agree, setAgree] = useState(false),
    [role, setRole] = useState<Role>();
  const valid =
    name.trim() &&
    validEmail(email) &&
    pw.length >= 8 &&
    pw === confirm &&
    agree &&
    role;
  return (
    <AuthCard title="Create your account">
      <SocialButtons action={a} />
      <form
        onChange={a.clear}
        onSubmit={(e) => {
          e.preventDefault();
          if (valid && role)
            a.run("submit", () => signUp({ name, email, role }, pw));
        }}
      >
        <div>
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <FormError
            message={name && !name.trim() ? "Enter your full name." : ""}
          />
        </div>
        <EmailInput value={email} change={setEmail} />
        <div>
          <PasswordInput
            signup
            value={pw}
            onChange={setPw}
            error={pw && pw.length < 8 ? "Use at least 8 characters." : ""}
          />
          <PasswordStrength value={pw} />
        </div>
        <PasswordInput
          signup
          confirm
          value={confirm}
          onChange={setConfirm}
          error={confirm && confirm !== pw ? "Passwords don't match." : ""}
        />
        <fieldset>
          <legend>Choose your role</legend>
          <div className="roles">
            {(["athlete", "coach"] as const).map((r) => (
              <label key={r} data-role={r}>
                <input
                  type="radio"
                  required
                  name="role"
                  checked={role === r}
                  onChange={() => setRole(r)}
                />
                {r === "athlete" ? <Dumbbell /> : <ClipboardList />}I&apos;m{" "}
                {r === "athlete" ? "an athlete" : "a coach"}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="consent">
          <input
            id="agree"
            type="checkbox"
            required
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <label htmlFor="agree">
            I agree to the <a href="#terms">Terms</a> and{" "}
            <a href="#privacy">Privacy Policy</a>
          </label>
        </div>
        <FormError message={a.error} />
        <Submit busy={a.busy} disabled={!valid}>
          Create account
        </Submit>
      </form>
      <p className="switch">
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </AuthCard>
  );
}
