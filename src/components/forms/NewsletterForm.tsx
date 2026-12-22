"use client";

import { ArrowRight, Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter sign-up with client-side validation. Submission is simulated:
 * this demo has no mailing backend, and the success copy says so plainly.
 */
export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    setEmail("");
  };

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-4 border-b border-ivory/15 pb-4">
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-bronze">
          <Check className="size-3.5" strokeWidth={1.5} />
        </span>
        <div>
          <p className="text-ivory">Thank you. You are on the list for The AUREL Letter.</p>
          <p className="mt-1 text-xs text-stone">
            Demo site: no email was stored or sent.{" "}
            <button type="button" onClick={() => setStatus("idle")} className="link-underline text-ivory">
              Add another
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div
        className={cn(
          "flex items-center border-b transition-colors duration-500",
          error ? "border-[#c2715f]" : "border-ivory/20 focus-within:border-bronze-light",
        )}
      >
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent py-4 text-base text-ivory placeholder:text-ivory/35 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          aria-label="Subscribe"
          className="group flex size-10 items-center justify-center rounded-full border border-ivory/20 transition-colors duration-500 hover:border-bronze hover:bg-bronze disabled:opacity-50"
        >
          {status === "submitting" ? (
            <span className="size-3.5 animate-spin rounded-full border border-ivory/30 border-t-ivory" />
          ) : (
            <ArrowRight strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
          )}
        </button>
      </div>
      <p id={`${id}-error`} role="alert" className="mt-2 min-h-5 text-xs text-[#d98b78]">
        {error}
      </p>
    </form>
  );
}
