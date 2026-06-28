const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const SUPABASE_ENV_ERROR =
  "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";

export function getSupabaseEnv(): { url: string; key: string } | null {
  if (!supabaseUrl || !supabaseKey) return null;
  return { url: supabaseUrl, key: supabaseKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}
