"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny global store for the two things entrance animations wait on:
 * the first-visit loader, and the page-transition cover.
 */
type State = { loaderDone: boolean; covering: boolean };

let state: State = { loaderDone: false, covering: false };
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

export const experience = {
  setLoaderDone() {
    if (state.loaderDone) return;
    state = { ...state, loaderDone: true };
    emit();
  },
  setCovering(covering: boolean) {
    if (state.covering === covering) return;
    state = { ...state, covering };
    emit();
  },
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

const serverState: State = { loaderDone: false, covering: false };

/** True once the loader has finished and no page-transition cover is up. */
export const useExperienceReady = () =>
  useSyncExternalStore(
    experience.subscribe,
    () => state.loaderDone && !state.covering,
    () => serverState.loaderDone,
  );
