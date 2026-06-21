import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { sanitizeRedirectPath } from "@/lib/auth-redirect";
import { syncUserWithBackend } from "@/lib/users-api";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Échange le code email / OAuth contre une session (cookies). */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const nextRaw = url.searchParams.get("next");
  const next = sanitizeRedirectPath(nextRaw, "/");

  const redirectTo = new URL(next, url.origin);

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.redirect(new URL("/auth?error=config", url.origin));
  }

  if (code) {
    const cookieStore = await cookies();
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        },
      },
    });

    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(
        new URL(`/auth?error=${encodeURIComponent(error.message)}`, url.origin),
      );
    }

    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.access_token) {
      await syncUserWithBackend(session.access_token);
    }
  }

  return NextResponse.redirect(redirectTo);
}
