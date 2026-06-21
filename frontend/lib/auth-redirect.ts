/** Évite les redirections ouvertes : uniquement chemins relatifs internes. */

const AUTH_PATH_PREFIX = "/auth";

export function sanitizeRedirectPath(
  raw: string | null | undefined,
  fallback: string,
): string {
  if (!raw || typeof raw !== "string") return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return fallback;
  if (trimmed.includes("://")) return fallback;
  return trimmed || fallback;
}

/** Page courante à réutiliser après connexion / inscription (hors routes auth). */
export function pathForAuthReturn(pathname: string, search = ""): string {
  if (pathname === AUTH_PATH_PREFIX || pathname.startsWith(`${AUTH_PATH_PREFIX}/`)) {
    return "/";
  }
  return sanitizeRedirectPath(`${pathname}${search}`, "/");
}

export function buildAuthHref(options?: {
  mode?: "login" | "signup";
  next?: string | null;
}): string {
  const params = new URLSearchParams();
  if (options?.mode === "signup") params.set("mode", "signup");
  if (options?.next) {
    params.set("next", sanitizeRedirectPath(options.next, "/"));
  }
  const qs = params.toString();
  return qs ? `${AUTH_PATH_PREFIX}?${qs}` : AUTH_PATH_PREFIX;
}
