"use client";

import { useActionState } from "react";
import { adminLogin } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(adminLogin, undefined);

  return (
    <form action={formAction} className="mx-auto mt-8 max-w-sm space-y-4">
      <div>
        <label htmlFor="password" className="text-sm font-medium text-neutral-700">
          Mot de passe administrateur
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1.5"
          placeholder="••••••••"
        />
      </div>
      {state?.error ? (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Connexion…" : "Se connecter"}
      </Button>
      <p className="text-center text-xs text-neutral-500">
        Démo : mot de passe <span className="font-mono font-semibold">admin</span> si{" "}
        <code className="rounded bg-neutral-100 px-1">ADMIN_PASSWORD</code> n’est pas défini.
      </p>
    </form>
  );
}
