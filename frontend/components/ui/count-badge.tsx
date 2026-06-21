"use client";

import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/hooks/use-mounted";

type CountBadgeProps = {
  count: number;
  max?: number;
  className?: string;
  ringClassName?: string;
};

/** Badge numérique rendu uniquement côté client (évite hydration mismatch avec Zustand persist). */
export function CountBadge({
  count,
  max = 99,
  className,
  ringClassName = "ring-white",
}: CountBadgeProps) {
  const mounted = useMounted();
  if (!mounted || count <= 0) return null;

  return (
    <span
      className={cn(
        "absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-md ring-2",
        ringClassName,
        className,
      )}
    >
      {count > max ? `${max}+` : count}
    </span>
  );
}
