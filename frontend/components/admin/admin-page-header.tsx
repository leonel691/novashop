import { cn } from "@/lib/utils";
import { hasAdminApi } from "@/lib/admin-api";

type Props = {
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
};

export function AdminPageHeader({ title, description, children, className }: Props) {
  const apiOn = hasAdminApi();
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between", className)}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-neutral-600">{description}</p>
        <p className="mt-2 text-xs text-neutral-500">
          API :{" "}
          <span
            className={cn(
              "rounded-full px-2 py-0.5 font-medium",
              apiOn ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900",
            )}
          >
            {apiOn ? "connectée" : "non configurée (NEXT_PUBLIC_API_BASE)"}
          </span>
        </p>
      </div>
      {children ? <div className="flex shrink-0 flex-wrap gap-2">{children}</div> : null}
    </div>
  );
}
