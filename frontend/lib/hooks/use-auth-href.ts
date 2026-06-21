"use client";

import { useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { buildAuthHref, pathForAuthReturn } from "@/lib/auth-redirect";

/** Lien `/auth` avec `?next=` = page actuelle (accueil, boutique, nouveautés, etc.). */
export function useAuthHref(mode?: "login" | "signup") {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return useMemo(() => {
    const search = searchParams.toString();
    const next = pathForAuthReturn(pathname, search ? `?${search}` : "");
    return buildAuthHref({ mode, next });
  }, [pathname, searchParams, mode]);
}
