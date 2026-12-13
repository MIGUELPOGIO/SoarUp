import { CircleAlert } from "lucide-react";
export default function FormError({
  message,
  id,
}: {
  message?: string;
  id?: string;
}) {
  return message ? (
    <div id={id} role="alert" className="err text-danger">
      <CircleAlert size={16} aria-hidden="true" />
      {message}
    </div>
  ) : null;
}
