"use client";

import { Check } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { BUDGET_RANGES, INQUIRY_TYPES } from "@/data/company";
import { getPropertyBySlug } from "@/data/properties";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type Fields = {
  name: string;
  email: string;
  phone: string;
  type: string;
  budget: string;
  message: string;
  consent: boolean;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s().-]{7,20}$/;

const validate = (f: Fields): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!EMAIL.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone.trim() && !PHONE.test(f.phone.trim())) e.phone = "Please enter a valid phone number, including country code.";
  if (!f.type) e.type = "Please choose what your enquiry concerns.";
  if (f.message.trim().length < 20) e.message = "A few more words (at least 20 characters) will help us prepare.";
  if (!f.consent) e.consent = "Please confirm we may contact you about this enquiry.";
  return e;
};

const isInquiryType = (v: string | null) => INQUIRY_TYPES.some((t) => t.value === v);

/**
 * Inquiry form with inline validation (on blur, then live) and a simulated
 * submission. Nothing is transmitted; the confirmation says so.
 */
export function ContactForm() {
  const params = useSearchParams();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const property = getPropertyBySlug(params.get("property") ?? "");
  const presetType = params.get("type");

  const initial = useMemo<Fields>(
    () => ({
      name: "",
      email: "",
      phone: "",
      type: isInquiryType(presetType) ? presetType! : property ? "buying" : "",
      budget: "",
      message: property
        ? `I would like to arrange a private viewing of ${property.name} (Ref. ${property.reference}).`
        : "",
      consent: false,
    }),
    [presetType, property],
  );

  const [fields, setFields] = useState<Fields>(initial);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [reference, setReference] = useState("");
  const [prevInitial, setPrevInitial] = useState(initial);

  // A new ?property / ?type (e.g. arriving from another enquiry link) re-seeds the form.
  if (prevInitial !== initial) {
    setPrevInitial(initial);
    setFields(initial);
    setTouched({});
    setStatus("idle");
  }

  const errors = validate(fields);
  const shown = (key: keyof Fields) => (touched[key] ? errors[key] : undefined);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => setFields((f) => ({ ...f, [key]: value }));
  const blur = (key: keyof Fields) => setTouched((t) => ({ ...t, [key]: true }));

  useGSAP(
    () => {
      if (status !== "success") return;
      gsap.from("[data-success]", { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" });
    },
    { scope: root, dependencies: [status] },
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, type: true, message: true, consent: true });
    const errs = validate(fields);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1400));
    setReference(`AU-${Date.now().toString(36).slice(-6).toUpperCase()}`);
    setStatus("success");
  };

  const reset = () => {
    setFields({ ...initial, message: "" });
    setTouched({});
    setStatus("idle");
  };

  if (status === "success") {
    const typeLabel = INQUIRY_TYPES.find((t) => t.value === fields.type)?.label;
    return (
      <div ref={root} role="status" className="flex flex-col gap-8 border-t border-ivory/15 pt-10">
        <span data-success className="flex size-14 items-center justify-center rounded-full bg-bronze">
          <Check strokeWidth={1.25} className="size-6" />
        </span>
        <h2 data-success className="display-md text-balance">
          Thank you, {fields.name.trim().split(" ")[0]}. <em className="italic text-stone">Your enquiry is recorded.</em>
        </h2>
        <dl data-success className="grid grid-cols-2 gap-6 border-y border-ivory/12 py-6 sm:grid-cols-3">
          <div>
            <dt className="label-mono text-stone">Reference</dt>
            <dd className="mt-2 font-mono text-ivory">{reference}</dd>
          </div>
          <div>
            <dt className="label-mono text-stone">Regarding</dt>
            <dd className="mt-2">{typeLabel}</dd>
          </div>
          <div>
            <dt className="label-mono text-stone">Reply to</dt>
            <dd className="mt-2 break-all">{fields.email}</dd>
          </div>
        </dl>
        <p data-success className="max-w-lg leading-relaxed text-ivory/65">
          In a live deployment, a partner would reply within one business day. This is a demonstration
          site: your details were validated in the browser only and were not sent or stored anywhere.
        </p>
        <div data-success>
          <Button onClick={reset} variant="outline" icon={false}>
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const fieldClass = "flex flex-col gap-1";
  const labelClass = "label-mono text-stone";
  const errorEl = (key: keyof Fields) => (
    <p id={`${id}-${key}-error`} role={shown(key) ? "alert" : undefined} className="min-h-5 text-xs text-[#d98b78]">
      {shown(key)}
    </p>
  );
  const aria = (key: keyof Fields) => ({
    id: `${id}-${key}`,
    "aria-invalid": !!shown(key),
    "aria-describedby": shown(key) ? `${id}-${key}-error` : undefined,
    onBlur: () => blur(key),
  });

  return (
    <div ref={root}>
      {property && (
        <p className="label-mono mb-10 inline-flex items-center gap-3 rounded-full border border-bronze/50 px-4 py-2.5 text-bronze-light">
          Enquiring about {property.name} · Ref. {property.reference}
        </p>
      )}
      <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className={fieldClass}>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Full name *
          </label>
          <input
            {...aria("name")}
            className="field-input"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Your name"
          />
          {errorEl("name")}
        </div>
        <div className={fieldClass}>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email *
          </label>
          <input
            {...aria("email")}
            type="email"
            className="field-input"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="name@example.com"
          />
          {errorEl("email")}
        </div>
        <div className={fieldClass}>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone <span className="normal-case opacity-60">(optional)</span>
          </label>
          <input
            {...aria("phone")}
            type="tel"
            className="field-input"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+20 100 000 0000"
          />
          {errorEl("phone")}
        </div>
        <div className={fieldClass}>
          <label htmlFor={`${id}-type`} className={labelClass}>
            Enquiry type *
          </label>
          <select {...aria("type")} className="field-input" value={fields.type} onChange={(e) => set("type", e.target.value)}>
            <option value="" disabled>
              Select one
            </option>
            {INQUIRY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          {errorEl("type")}
        </div>
        <div className={cn(fieldClass, "sm:col-span-2")}>
          <span id={`${id}-budget-label`} className={labelClass}>
            Budget <span className="normal-case opacity-60">(optional)</span>
          </span>
          <div role="radiogroup" aria-labelledby={`${id}-budget-label`} className="mt-3 flex flex-wrap gap-2">
            {BUDGET_RANGES.map((b) => {
              const active = fields.budget === b.value;
              return (
                <button
                  key={b.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => set("budget", active ? "" : b.value)}
                  className={cn(
                    "label-mono rounded-full border px-4 py-2.5 transition-colors duration-500",
                    active ? "border-ivory bg-ivory text-ink" : "border-ivory/20 text-ivory/70 hover:text-ivory",
                  )}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className={cn(fieldClass, "mt-4 sm:col-span-2")}>
          <label htmlFor={`${id}-message`} className={labelClass}>
            Message *
          </label>
          <textarea
            {...aria("message")}
            rows={5}
            className="field-input resize-none"
            value={fields.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Tell us about the home or opportunity you have in mind."
          />
          {errorEl("message")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-consent`} className="flex cursor-pointer items-start gap-4">
            <input
              {...aria("consent")}
              type="checkbox"
              checked={fields.consent}
              onChange={(e) => {
                set("consent", e.target.checked);
                blur("consent");
              }}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-bronze-light",
                fields.consent ? "border-bronze bg-bronze" : "border-ivory/30",
              )}
            >
              {fields.consent && <Check strokeWidth={1.5} className="size-3.5" />}
            </span>
            <span className="text-sm leading-relaxed text-ivory/65">
              I agree that AUREL may contact me about this enquiry. We never share client details.
            </span>
          </label>
          {errorEl("consent")}
        </div>
        <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
          <Button type="submit" size="lg" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send enquiry"}
          </Button>
          <p className="label-mono text-ivory/40">Demo form · Nothing is transmitted</p>
        </div>
      </form>
    </div>
  );
}
