"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { MOTION_QUERIES } from "@/lib/motion";

type CursorState = { mode: "default" | "hover" | "label" | "hidden"; label: string };

/**
 * Two-part cursor: a precise dot and a lagging ring. Elements opt into
 * contextual states with `data-cursor="View"` (label) or `data-cursor="hide"`.
 * Links and buttons get a subtle hover state automatically.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [state, setRawState] = useState<CursorState>({ mode: "default", label: "" });
  const setState = (next: CursorState) =>
    setRawState((prev) => (prev.mode === next.mode && prev.label === next.label ? prev : next));
  const pathname = usePathname();

  useEffect(() => {
    const mql = window.matchMedia(`${MOTION_QUERIES.finePointer} and ${MOTION_QUERIES.motion}`);
    const update = () => setEnabled(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3.out" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3.out" });

    let visible = false;
    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const contextual = target?.closest<HTMLElement>("[data-cursor]");
      if (contextual) {
        const value = contextual.dataset.cursor ?? "";
        setState(value === "hide" ? { mode: "hidden", label: "" } : { mode: "label", label: value });
        return;
      }
      const interactive = target?.closest("a, button, [role='button'], label, select, summary");
      setState({ mode: interactive ? "hover" : "default", label: "" });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    };

    const onDown = () => gsap.to(ring.current, { scale: 0.85, duration: 0.2 });
    const onUp = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: "back.out(2)" });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  // A route change can remove the hovered element without a pointerover event.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resetting transient UI on navigation
    setState({ mode: "default", label: "" });
  }, [pathname]);

  if (!enabled) return null;

  const isLabel = state.mode === "label";
  const ringSize = isLabel ? 92 : state.mode === "hover" ? 58 : 34;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[110] opacity-0"
      >
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-500 ease-[var(--ease-luxe)]"
          style={{
            width: ringSize,
            height: ringSize,
            backgroundColor: isLabel ? "var(--color-bronze)" : "transparent",
            borderColor: isLabel ? "var(--color-bronze)" : "rgb(244 241 234 / 0.45)",
            opacity: state.mode === "hidden" ? 0 : 1,
          }}
        >
          <span
            className="label-mono text-[0.625rem] text-ivory transition-opacity duration-300"
            style={{ opacity: isLabel ? 1 : 0 }}
          >
            {state.label}
          </span>
        </div>
      </div>
      <div ref={dot} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[111] opacity-0">
        <div
          className="h-1.5 w-1.5 rounded-full bg-ivory mix-blend-difference transition-transform duration-300"
          style={{ transform: `translate(-50%, -50%) scale(${isLabel || state.mode === "hidden" ? 0 : 1})` }}
        />
      </div>
    </>
  );
}
