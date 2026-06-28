"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { tryCreateClient } from "@/utils/supabase/client";

export function useSupabaseSession(): Session | null {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const supabase = tryCreateClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session: s } }) => setSession(s));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    const subscription = data.subscription;

    return () => subscription.unsubscribe();
  }, []);

  return session;
}
