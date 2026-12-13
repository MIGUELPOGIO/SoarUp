"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import FormError from "./FormError";
export default function PasswordInput({
  value,
  onChange,
  confirm = false,
  signup = false,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  confirm?: boolean;
  signup?: boolean;
  error?: string;
}) {
  const [show, toggle] = useState(false);
  const id = confirm ? "confirm" : "password",
    label = confirm ? "Confirm password" : "Password";
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className="secret">
        <input
          id={id}
          autoComplete={signup ? "new-password" : "current-password"}
          required
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
        />
        <button
          type="button"
          aria-label={(show ? "Hide " : "Show ") + label.toLowerCase()}
          onClick={() => toggle(!show)}
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      <FormError id={id + "-error"} message={error} />
    </div>
  );
}
