"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Cairo",
});

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

/** Cairo local time, the firm's home desk. Rendered client-side only. */
export function LocalClock({ city = "Cairo", timeZone = "Africa/Cairo" }: { city?: string; timeZone?: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      timeZone === "Africa/Cairo"
        ? formatter.format(new Date())
        : new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date()),
    () => "--:--",
  );

  return (
    <span className="label-mono flex items-center gap-2 text-ivory/55">
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bronze-light opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-bronze-light" />
      </span>
      {city} <span className="tabular-nums text-ivory/80">{time}</span>
    </span>
  );
}
