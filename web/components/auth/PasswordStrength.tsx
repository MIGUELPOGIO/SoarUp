export default function PasswordStrength({ value }: { value: string }) {
  const score =
    value.length < 8
      ? 1
      : value.length >= 10 &&
          /[a-z]/.test(value) &&
          /[A-Z]/.test(value) &&
          /[^A-Za-z]/.test(value)
        ? 3
        : 2;
  return (
    <div className="strength" aria-live="polite">
      {value ? (
        <>
          <span className={"meter level" + score}>
            <i />
            <i />
            <i />
          </span>
          {["", "Weak", "Okay", "Strong"][score]}
        </>
      ) : (
        "Use at least 8 characters."
      )}
    </div>
  );
}
