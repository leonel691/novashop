import type { User } from "@supabase/supabase-js";
import { fetchCurrentUser, syncUserWithBackend, type AppUserDto } from "@/lib/users-api";
import type { ProfileForm } from "@/lib/stores/use-profile";
import { useProfileStore } from "@/lib/stores/use-profile";

export const GUEST_EMAIL = "guest@novashop.cm";
export const GUEST_NAME = "Invité NovaShop";
export const DEFAULT_PHONE = "+237";

export function isGuestProfile(profile: ProfileForm): boolean {
  return profile.email === GUEST_EMAIL || profile.fullName === GUEST_NAME;
}

export function profileFromSupabaseUser(user: User | null | undefined): Partial<ProfileForm> | null {
  if (!user?.email) return null;
  const meta = user.user_metadata ?? {};
  const fullName =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    (typeof meta.name === "string" && meta.name.trim()) ||
    user.email.split("@")[0] ||
    "";
  const phone =
    typeof meta.phone === "string" && meta.phone.trim() ? meta.phone.trim() : undefined;
  return { email: user.email, fullName, phone };
}

export function profileFromApiUser(dto: AppUserDto): Partial<ProfileForm> {
  return {
    email: dto.email,
    fullName: dto.fullName?.trim() || dto.email.split("@")[0] || "",
  };
}

/** Fusionne API + Supabase + état local (préserve téléphone / nom déjà saisis). */
export function mergeAuthenticatedProfile(
  current: ProfileForm,
  api: Partial<ProfileForm> | null,
  supabase: Partial<ProfileForm> | null,
): ProfileForm {
  const email =
    api?.email ||
    supabase?.email ||
    (current.email === GUEST_EMAIL ? "" : current.email);

  const apiName = api?.fullName?.trim();
  const sbName = supabase?.fullName?.trim();
  const nameMissing =
    !current.fullName?.trim() || current.fullName === GUEST_NAME;
  const fullName =
    apiName ||
    sbName ||
    (nameMissing ? (email || current.email).split("@")[0] : current.fullName);

  const phoneIsDefault =
    !current.phone?.trim() || current.phone === DEFAULT_PHONE;
  const phone =
    (phoneIsDefault && (supabase?.phone || api?.phone)) ||
    current.phone ||
    DEFAULT_PHONE;

  return {
    fullName: fullName?.trim() || "Utilisateur",
    email: email || current.email,
    phone,
  };
}

function applyMergedProfile(api: Partial<ProfileForm> | null, supabase: Partial<ProfileForm> | null) {
  const current = useProfileStore.getState().profile;
  useProfileStore.getState().updateProfile(mergeAuthenticatedProfile(current, api, supabase));
}

/** Met à jour le store profil après connexion / inscription (Supabase + API). */
export async function hydrateProfileFromAuth(accessToken: string, user: User | null | undefined) {
  const fromSupabase = profileFromSupabaseUser(user);
  if (fromSupabase) {
    applyMergedProfile(null, fromSupabase);
  }

  let result = await fetchCurrentUser(accessToken);
  if (!result.ok && result.status === 404) {
    result = await syncUserWithBackend(accessToken);
  }

  if (result.ok) {
    applyMergedProfile(profileFromApiUser(result.data), fromSupabase);
  }
}
