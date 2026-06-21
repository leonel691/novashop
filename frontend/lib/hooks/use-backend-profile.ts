"use client";

import { useEffect } from "react";
import { fetchCurrentUser, syncUserWithBackend } from "@/lib/users-api";
import {
  mergeAuthenticatedProfile,
  profileFromApiUser,
  profileFromSupabaseUser,
} from "@/lib/profile-hydration";
import { useProfileStore } from "@/lib/stores/use-profile";
import { useSupabaseSession } from "@/lib/hooks/use-supabase-session";

/** Charge le profil depuis Supabase puis l’API Nest après connexion. */
export function useBackendProfile() {
  const session = useSupabaseSession();
  const updateProfile = useProfileStore((s) => s.updateProfile);

  useEffect(() => {
    const user = session?.user;
    const token = session?.access_token;

    const fromSupabase = profileFromSupabaseUser(user);
    if (fromSupabase) {
      const current = useProfileStore.getState().profile;
      updateProfile(mergeAuthenticatedProfile(current, null, fromSupabase));
    }

    if (!token) return;

    let cancelled = false;

    (async () => {
      let result = await fetchCurrentUser(token);
      if (!result.ok && result.status === 404) {
        result = await syncUserWithBackend(token);
      }
      if (cancelled || !result.ok) return;

      const current = useProfileStore.getState().profile;
      updateProfile(
        mergeAuthenticatedProfile(
          current,
          profileFromApiUser(result.data),
          fromSupabase,
        ),
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [session?.access_token, session?.user?.id, session?.user?.email, updateProfile]);
}
