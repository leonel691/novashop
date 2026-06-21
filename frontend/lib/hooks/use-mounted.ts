"use client";

import { useEffect, useState } from "react";

/** true après le premier rendu client — évite les mismatches SSR (localStorage, session). */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
