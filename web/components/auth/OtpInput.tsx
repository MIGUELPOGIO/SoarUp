"use client";
// One native field supports paste, autofill and keyboard editing across all six boxes.
export default function OtpInput({
  value,
  change,
}: {
  value: string;
  change: (code: string) => void;
}) {
  return (
    <div>
      <label htmlFor="otp">6-digit code</label>
      <div className="otp">
        <input
          id="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          required
          autoFocus
          value={value}
          onChange={(e) =>
            change(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
        />
        <div aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={i === value.length ? "next" : ""}>
              {value[i]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
