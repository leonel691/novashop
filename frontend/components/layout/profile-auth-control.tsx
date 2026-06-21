"use client";

import Link from "next/link";
import { Suspense } from "react";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthHref } from "@/lib/hooks/use-auth-href";
import { useMounted } from "@/lib/hooks/use-mounted";
import { useSupabaseSession } from "@/lib/hooks/use-supabase-session";
import { cn } from "@/lib/utils";

const headerIconBtn =
  "rounded-full text-neutral-700 transition-all duration-200 ease-out hover:bg-nova-surface hover:text-nova-800 hover:shadow-md active:scale-95 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-out hover:[&_svg]:scale-110 hover:[&_svg]:text-nova-900 focus-visible:ring-2 focus-visible:ring-nova-800/25 focus-visible:ring-offset-2";

type ProfileAuthControlProps = {
  /** header = bouton Rejoindre + icône profil ; dock = libellé adapté au dock mobile */
  variant?: "header" | "dock";
  dockActive?: boolean;
};

function ProfileAuthControlInner({
  variant = "header",
  dockActive = false,
}: ProfileAuthControlProps) {
  const mounted = useMounted();
  const session = useSupabaseSession();
  const isLoggedIn = mounted && Boolean(session);
  const authHref = useAuthHref();

  if (variant === "dock") {
    const href = isLoggedIn ? "/profil" : authHref;
    const label = isLoggedIn ? "Profil" : "Rejoindre";

    return (
      <Link
        href={href}
        className={cn(
          "relative flex h-11 items-center justify-center rounded-full px-3 transition-all duration-200",
          dockActive
            ? "min-w-[122px] gap-2 bg-neutral-900 text-white"
            : "min-w-[54px] text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900",
          !isLoggedIn && !dockActive && "min-w-[72px]",
        )}
        aria-label={label}
      >
        {isLoggedIn ? (
          <>
            <UserRound className="size-5 stroke-[1.9]" />
            {dockActive ? <span className="text-xs font-semibold">{label}</span> : null}
          </>
        ) : (
          <span
            className={cn(
              "text-[10px] font-bold uppercase tracking-wide",
              dockActive ? "text-white" : "text-nova-800",
            )}
          >
            Rejoindre
          </span>
        )}
      </Link>
    );
  }

  if (!isLoggedIn) {
    return (
      <Button
        asChild
        size="sm"
        className={cn(
          "h-9 shrink-0 rounded-full px-4 text-xs font-semibold",
          "bg-nova-900 text-white shadow-sm hover:bg-nova-800",
        )}
      >
        <Link href={authHref} aria-label="Rejoindre NovaShop">
          Rejoindre
        </Link>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(headerIconBtn, "rounded-full")}
      aria-label="Mon profil"
      title="Mon profil"
      asChild
    >
      <Link href="/profil">
        <UserRound className="size-5 stroke-[1.75]" />
      </Link>
    </Button>
  );
}

function ProfileAuthControlFallback({
  variant = "header",
  dockActive = false,
}: ProfileAuthControlProps) {
  if (variant === "dock") {
    return (
      <span
        className={cn(
          "flex h-11 min-w-[72px] items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide text-nova-800/60",
          dockActive && "min-w-[122px] bg-neutral-900 text-white/60",
        )}
      >
        Rejoindre
      </span>
    );
  }

  return (
    <Button
      size="sm"
      disabled
      className="h-9 shrink-0 rounded-full px-4 text-xs font-semibold opacity-70"
    >
      Rejoindre
    </Button>
  );
}

/** Invité → « Rejoindre » vers /auth?next=page actuelle ; connecté → icône profil */
export function ProfileAuthControl(props: ProfileAuthControlProps) {
  return (
    <Suspense fallback={<ProfileAuthControlFallback {...props} />}>
      <ProfileAuthControlInner {...props} />
    </Suspense>
  );
}
