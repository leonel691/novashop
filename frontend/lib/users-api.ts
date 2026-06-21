/** Client API Nest — routes `/api/v1/users/*` */

export type AppUserDto = {
  id: string;
  supabaseUserId: string;
  email: string;
  fullName: string | null;
  lastLoginAt: string | null;
  createdAt: string;
};

function apiBase(): string {
  return process.env.NEXT_PUBLIC_API_BASE?.replace(/\/$/, "") ?? "";
}

async function authFetch<T>(
  path: string,
  accessToken: string,
  init?: RequestInit,
): Promise<{ ok: true; data: T } | { ok: false; status: number; message: string }> {
  const base = apiBase();
  if (!base) {
    return { ok: false, status: 0, message: "NEXT_PUBLIC_API_BASE non défini." };
  }
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  try {
    const res = await fetch(url, {
      ...init,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        ...init?.headers,
      },
    });
    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const message =
        typeof data === "object" && data !== null && "message" in data
          ? String((data as { message: unknown }).message)
          : res.statusText;
      return { ok: false, status: res.status, message };
    }
    return { ok: true, data: data as T };
  } catch (e) {
    return {
      ok: false,
      status: 0,
      message: e instanceof Error ? e.message : "Erreur réseau",
    };
  }
}

export async function syncUserWithBackend(accessToken: string) {
  return authFetch<AppUserDto>("/users/sync", accessToken, { method: "POST" });
}

export async function fetchCurrentUser(accessToken: string) {
  return authFetch<AppUserDto>("/users/me", accessToken);
}

export type DeleteAccountResult = { ok: true; deletedFromAuth: boolean };

export async function deleteAccount(accessToken: string) {
  return authFetch<DeleteAccountResult>("/users/me", accessToken, { method: "DELETE" });
}
