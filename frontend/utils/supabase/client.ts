import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv, SUPABASE_ENV_ERROR } from "@/utils/supabase/env";

export function createClient(): SupabaseClient {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error(SUPABASE_ENV_ERROR);
  }

  return createBrowserClient(env.url, env.key);
}

/** Client navigateur ou `null` si les variables Supabase ne sont pas définies. */
export function tryCreateClient(): SupabaseClient | null {
  const env = getSupabaseEnv();
  if (!env) return null;
  return createBrowserClient(env.url, env.key);
}
