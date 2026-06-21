"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ProfileForm = {
  fullName: string;
  email: string;
  phone: string;
};

type ProfileState = {
  profile: ProfileForm;
  avatarUrl: string;
  updateProfile: (payload: ProfileForm) => void;
  setAvatarUrl: (url: string) => void;
  resetToGuest: () => void;
};

const defaultAvatar =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&q=80";

export const avatarOptions = [
  defaultAvatar,
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&q=80",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&q=80",
];

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: {
        fullName: "Invité NovaShop",
        email: "guest@novashop.cm",
        phone: "+237",
      },
      avatarUrl: defaultAvatar,
      updateProfile: (payload) => set({ profile: payload }),
      setAvatarUrl: (url) => set({ avatarUrl: url }),
      resetToGuest: () =>
        set({
          profile: {
            fullName: "Invité NovaShop",
            email: "guest@novashop.cm",
            phone: "+237",
          },
          avatarUrl: defaultAvatar,
        }),
    }),
    { name: "novashop-profile-v1" },
  ),
);
