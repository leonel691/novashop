"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";

export function useSupabaseSession(): Session | null {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | undefined;
    try {
      const supabase = createClient();
      supabase.auth.getSession().then(({ data: { session: s } }) => setSession(s));
      const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
      subscription = data.subscription;
    } catch {
      setSession(null);
    }
    return () => subscription?.unsubscribe();
  }, []);

  return session;
}
