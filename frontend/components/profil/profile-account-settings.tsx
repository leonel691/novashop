"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { deleteAccount } from "@/lib/users-api";
import { useProfileStore } from "@/lib/stores/use-profile";
import { tryCreateClient } from "@/utils/supabase/client";
import { cn } from "@/lib/utils";

const CONFIRM_WORD = "SUPPRIMER";

export function ProfileAccountSettings({ email }: { email: string }) {
  const router = useRouter();
  const resetToGuest = useProfileStore((s) => s.resetToGuest);
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setError(null);
    if (confirmText.trim() !== CONFIRM_WORD) {
      setError(`Tapez ${CONFIRM_WORD} pour confirmer.`);
      return;
    }

    setPending(true);
    try {
      const supabase = tryCreateClient();
      if (!supabase) {
        setError("Authentification indisponible.");
        setPending(false);
        return;
      }
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const token = session?.access_token;
      if (!token) {
        setError("Session expirée. Reconnectez-vous.");
        setPending(false);
        return;
      }

      const result = await deleteAccount(token);
      if (!result.ok) {
        setError(result.message || "Impossible de supprimer le compte.");
        setPending(false);
        return;
      }

      await supabase.auth.signOut();
      resetToGuest();
      router.push("/");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inattendue.");
      setPending(false);
    }
  }

  return (
    <Card className="border-red-200/80 bg-red-50/30 shadow-sm sm:col-span-2">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg text-red-900">
          <AlertTriangle className="size-5" />
          Paramètres du compte
        </CardTitle>
        <CardDescription>
          Suppression définitive de votre compte NovaShop et de vos données associées.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!open ? (
          <Button
            type="button"
            variant="secondary"
            className="border-red-200 text-red-800 hover:bg-red-100"
            onClick={() => setOpen(true)}
          >
            Supprimer mon compte
          </Button>
        ) : (
          <div className="space-y-3 rounded-xl border border-red-200 bg-white p-4">
            <p className="text-sm text-neutral-700">
              Cette action est <strong>irréversible</strong>. Votre profil sera retiré de notre
              base ({email}).
            </p>
            <p className="text-xs text-neutral-500">
              Saisissez <span className="font-mono font-semibold">{CONFIRM_WORD}</span> pour
              confirmer.
            </p>
            <Input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder={CONFIRM_WORD}
              autoComplete="off"
              disabled={pending}
              className="max-w-xs font-mono"
            />
            {error ? (
              <p className={cn("text-sm font-medium text-red-700")}>{error}</p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                disabled={pending}
                onClick={() => {
                  setOpen(false);
                  setConfirmText("");
                  setError(null);
                }}
              >
                Annuler
              </Button>
              <Button
                type="button"
                disabled={pending || confirmText.trim() !== CONFIRM_WORD}
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={() => void handleDelete()}
              >
                {pending ? "Suppression…" : "Confirmer la suppression"}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
