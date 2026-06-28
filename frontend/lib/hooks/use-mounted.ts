"use client";

import { useSyncExternalStore } from "react";

/** true après le premier rendu client — évite les mismatches SSR (localStorage, session). */
export function useMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
