"use client";
import { useRouter } from "next/navigation";
import { LoaderCircle, Smartphone } from "lucide-react";
import { socialSignIn } from "@/lib/mockAuth";
import type { useAction } from "./useAction";
export default function SocialButtons({
  action,
}: {
  action: ReturnType<typeof useAction>;
}) {
  const router = useRouter();
  return (
    <>
      <div className="social">
        {["Facebook", "Google", "phone number"].map((provider) => (
          <button
            type="button"
            key={provider}
            className="action"
            disabled={!!action.busy}
            aria-busy={action.busy === provider}
            onClick={() => {
              if (provider === "phone number") {
                return action.run(
                  provider,
                  async () => {
                    await new Promise((resolve) => setTimeout(resolve, 450));
                    router.push("/phone");
                  },
                  "",
                );
              }
              return action.run(provider, socialSignIn);
            }}
          >
            {action.busy === provider ? (
              <LoaderCircle className="spin" aria-hidden="true" />
            ) : provider === "phone number" ? (
              <Smartphone size={20} aria-hidden="true" />
            ) : (
              <ProviderIcon provider={provider} />
            )}
            Continue with {provider}
          </button>
        ))}
      </div>
      <p className="note">
        Demo mode: real Facebook/Google login is added with the backend.
      </p>
      <div className="divider">or</div>
    </>
  );
}

function ProviderIcon({ provider }: { provider: string }) {
  if (provider === "Facebook")
    return (
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="12" fill="#0866FF" />
        <path
          fill="#fff"
          d="M13.7 23.88v-8.53h2.86l.54-3.35h-3.4V9.83c0-.97.48-1.85 2-1.85h1.55V5.13s-1.4-.25-2.75-.25c-2.84 0-4.69 1.72-4.69 4.83V12H6.75v3.35h3.06v8.45a12 12 0 0 0 3.89.08Z"
        />
      </svg>
    );
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48">
      <path
        fill="#4285F4"
        d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84a10.12 10.12 0 0 1-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17Z"
      />
      <path
        fill="#34A853"
        d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7A22 22 0 0 0 24 46Z"
      />
      <path
        fill="#FBBC05"
        d="M11.69 28.18a13.2 13.2 0 0 1 0-8.36v-5.7H4.34a22 22 0 0 0 0 19.76Z"
      />
      <path
        fill="#EA4335"
        d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31A21.14 21.14 0 0 0 24 2 22 22 0 0 0 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07Z"
      />
    </svg>
  );
}
