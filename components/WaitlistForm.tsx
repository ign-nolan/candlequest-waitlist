"use client";

import { useState } from "react";
import { submitWaitlistSignup } from "@/app/actions";

type FormState = "idle" | "submitting" | "success" | "error";

export function WaitlistForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    setState("submitting");
    setErrorMessage("");

    const result = await submitWaitlistSignup(formData);

    if (result.ok) {
      setState("success");
      return;
    }

    setState("error");
    setErrorMessage(
      result.error === "already_on_list"
        ? "Already on the list"
        : "Something went wrong"
    );
  }

  if (state === "success") {
    return (
      <p className="max-w-md text-center font-sans text-sm leading-relaxed text-[var(--cream)] sm:text-base">
        You&apos;re on the list. We&apos;ll let you know when CandleQuest is
        ready.
      </p>
    );
  }

  return (
    <form
      action={handleSubmit}
      className="flex w-full max-w-md flex-col gap-4"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="your@email.com"
        disabled={state === "submitting"}
        className="w-full border border-[var(--border-subtle)] bg-black/40 px-4 py-3 font-mono text-sm text-[var(--cream)] placeholder:font-mono placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--gold)] disabled:opacity-60"
      />

      <label className="group flex cursor-pointer items-center gap-3 font-mono text-xs text-[var(--muted)] opacity-80 sm:text-sm">
        <input
          type="checkbox"
          name="wants_updates"
          defaultChecked
          disabled={state === "submitting"}
          className="sr-only"
        />
        <span
          aria-hidden
          className="flex h-4 w-4 shrink-0 items-center justify-center border border-[var(--border-subtle)] bg-black/40 transition-colors group-has-[:checked]:border-[var(--gold)] group-has-[:checked]:bg-[var(--gold)]"
        >
          <svg
            className="h-2.5 w-2.5 text-[#0a0a0a] opacity-0 group-has-[:checked]:opacity-100"
            viewBox="0 0 12 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 5.5L4.5 9L11 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        Send me updates
      </label>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full bg-[var(--gold)] px-4 py-3 font-mono text-sm font-bold uppercase tracking-wider text-[#0a0a0a] transition-opacity hover:opacity-90 disabled:animate-pulse disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "submitting" ? "Joining..." : "Join Waitlist"}
      </button>

      {state === "error" && errorMessage && (
        <p className="text-center font-sans text-xs text-[var(--red-accent)] sm:text-sm">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
