import FormError from "./FormError";
export const validEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
export default function EmailInput({
  value,
  change,
}: {
  value: string;
  change: (v: string) => void;
}) {
  const invalid = !!value && !validEmail(value);
  return (
    <div>
      <label htmlFor="email">Email</label>
      <input
        type="email"
        id="email"
        required
        autoComplete="email"
        value={value}
        onChange={(e) => change(e.target.value)}
        aria-invalid={invalid}
        aria-describedby={invalid ? "email-error" : undefined}
      />
      <FormError
        id="email-error"
        message={invalid ? "Enter a valid email address." : ""}
      />
    </div>
  );
}
