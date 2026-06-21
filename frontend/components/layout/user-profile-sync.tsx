"use client";

import { useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { syncUserWithBackend } from "@/lib/users-api";
import {
  mergeAuthenticatedProfile,
  profileFromApiUser,
  profileFromSupabaseUser,
} from "@/lib/profile-hydration";
import { useProfileStore } from "@/lib/stores/use-profile";

/** Après login ou au chargement avec session, sync API + mise à jour du profil local. */
export function UserProfileSync() {
  const updateProfile = useProfileStore((s) => s.updateProfile);

  useEffect(() => {
    let cancelled = false;

    const applySessionProfile = (user: Parameters<typeof profileFromSupabaseUser>[0]) => {
      const patch = profileFromSupabaseUser(user);
      if (!patch) return;
      const current = useProfileStore.getState().profile;
      updateProfile(mergeAuthenticatedProfile(current, null, patch));
    };

    const sync = async (accessToken: string | undefined, user: Parameters<typeof profileFromSupabaseUser>[0]) => {
      applySessionProfile(user);
      if (!accessToken || cancelled) return;

      const result = await syncUserWithBackend(accessToken);
      if (cancelled || !result.ok) return;

      const current = useProfileStore.getState().profile;
      const fromSupabase = profileFromSupabaseUser(user);
      updateProfile(
        mergeAuthenticatedProfile(current, profileFromApiUser(result.data), fromSupabase),
      );
    };

    let supabase: ReturnType<typeof createClient>;
    try {
      supabase = createClient();
    } catch {
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      void sync(session?.access_token, session?.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "TOKEN_REFRESHED" || event === "INITIAL_SESSION") return;
      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        void sync(session?.access_token, session?.user);
      }
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [updateProfile]);

  return null;
}
