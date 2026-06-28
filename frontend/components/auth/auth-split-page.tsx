"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";
import { sanitizeRedirectPath } from "@/lib/auth-redirect";
import { tryCreateClient } from "@/utils/supabase/client";
import { hydrateProfileFromAuth } from "@/lib/profile-hydration";
import { cn } from "@/lib/utils";

type Mode = "login" | "signup";

const gradientPanel =
  "bg-gradient-to-br from-nova-950 via-nova-900 to-nova-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]";

function FormInput({
  id,
  name,
  type = "text",
  label,
  autoComplete,
  disabled,
}: {
  id: string;
  name: string;
  type?: string;
  label: string;
  autoComplete?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={label}
        disabled={disabled}
        className="h-11 w-full rounded-xl border-0 bg-neutral-100 px-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 disabled:opacity-50 sm:h-12"
      />
    </div>
  );
}

function SocialRow() {
  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {[
        { label: "Facebook", char: "f" },
        { label: "Google", char: "G" },
        { label: "LinkedIn", char: "in" },
      ].map((s) => (
        <button
          key={s.label}
          type="button"
          aria-label={s.label}
          title="Bientôt disponible"
          disabled
          className="flex size-9 shrink-0 cursor-not-allowed items-center justify-center rounded-full border-2 border-neutral-200 text-xs font-bold text-neutral-400 opacity-60 sm:size-10 sm:text-sm"
        >
          {s.char}
        </button>
      ))}
    </div>
  );
}

function useIsDesktop(breakpointPx = 768) {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpointPx}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpointPx]);

  return isDesktop;
}

export function AuthSplitPage({
  initialMode = "login",
  defaultNext,
  urlError,
}: {
  initialMode?: Mode;
  defaultNext?: string;
  urlError?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextQs = searchParams.get("next");

  const loginRedirect = useMemo(
    () => sanitizeRedirectPath(nextQs ?? defaultNext ?? null, "/"),
    [nextQs, defaultNext],
  );

  const [mode, setMode] = useState<Mode>(initialMode);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [pending, setPending] = useState(false);
  const isDesktop = useIsDesktop();

  const signupRedirect = loginRedirect;

  const configErrorMessage =
    "Authentification indisponible : copiez frontend/.env.example vers frontend/.env.local et renseignez NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (clé anon du dashboard Supabase).";

  const decodedUrlError = urlError ? decodeURIComponent(urlError) : null;
  const urlErrorMessage =
    decodedUrlError === "config"
      ? configErrorMessage
      : decodedUrlError;

  useEffect(() => {
    const supabase = tryCreateClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace(loginRedirect);
      }
    });
  }, [router, loginRedirect]);

  function syncAuthUrl(nextMode: Mode) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextMode === "signup") params.set("mode", "signup");
    else params.delete("mode");
    if (!params.has("next") && loginRedirect !== "/") {
      params.set("next", loginRedirect);
    }
    const qs = params.toString();
    router.replace(qs ? `/auth?${qs}` : "/auth", { scroll: false });
  }

  function goLogin() {
    setMode("login");
    setMessage(null);
    syncAuthUrl("login");
  }

  function goSignup() {
    setMode("signup");
    setMessage(null);
    syncAuthUrl("signup");
  }

  async function handleSubmitLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");

    if (!email || !password) {
      setMessage({ kind: "err", text: "Renseignez l’e-mail et le mot de passe." });
      return;
    }

    setPending(true);
    const supabase = tryCreateClient();
    if (!supabase) {
      setPending(false);
      setMessage({ kind: "err", text: configErrorMessage });
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setPending(false);

    if (error) {
      setMessage({ kind: "err", text: error.message });
      return;
    }

    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.access_token) {
      await hydrateProfileFromAuth(session.access_token, session.user);
    }

    router.push(loginRedirect);
    router.refresh();
  }

  async function handleSubmitSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");

    if (!email || !password || password.length < 6) {
      setMessage({
        kind: "err",
        text: "E-mail valide et mot de passe d’au moins 6 caractères requis.",
      });
      return;
    }

    const origin = window.location.origin;
    const callback = `${origin}/auth/callback?next=${encodeURIComponent(signupRedirect)}`;

    setPending(true);
    const supabase = tryCreateClient();
    if (!supabase) {
      setPending(false);
      setMessage({ kind: "err", text: configErrorMessage });
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: callback,
        data: {
          full_name: name || undefined,
        },
      },
    });
    setPending(false);

    if (error) {
      setMessage({ kind: "err", text: error.message });
      return;
    }

    if (data.session) {
      if (data.session.access_token) {
        await hydrateProfileFromAuth(data.session.access_token, data.session.user);
      }
      setMessage({
        kind: "ok",
        text: "Compte créé. Redirection…",
      });
      router.push(signupRedirect);
      router.refresh();
      return;
    }

    setMessage({
      kind: "ok",
      text: "Consultez votre boîte mail pour confirmer votre compte. Après validation, vous serez redirigé vers la page choisie.",
    });
  }

  const slideTransition = { type: "spring" as const, stiffness: 300, damping: 32 };
  const displayMessage =
    message ??
    (urlErrorMessage ? { kind: "err" as const, text: urlErrorMessage } : null);
  const cardShell = cn(
    "relative w-full overflow-hidden rounded-xl bg-white shadow-xl shadow-neutral-900/10 ring-1 ring-black/5",
    "sm:rounded-2xl md:rounded-3xl",
    "min-h-[min(380px,calc(100dvh-7rem))] max-h-[min(580px,calc(100dvh-7rem))]",
    "sm:max-h-[min(620px,calc(100dvh-7.5rem))] lg:max-h-[min(660px,calc(100dvh-8rem))]",
  );
  const columnClass =
    "relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-5 sm:px-8 sm:py-7 md:w-1/2 md:px-10 md:py-9 lg:px-12 lg:py-10";

  return (
    <div className="flex w-full flex-col items-center justify-center px-3 py-4 sm:px-5 sm:py-6 md:px-6 lg:px-8">
      <div className="relative mx-auto w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
        <Link
          href="/"
          className="absolute right-0 top-0 z-30 text-xs font-medium text-neutral-500 underline-offset-2 hover:text-neutral-900 hover:underline sm:text-sm"
        >
          ← Accueil
        </Link>

        {(nextQs || defaultNext) && (
          <p className="pr-24 pt-1 text-left text-[11px] text-neutral-500 sm:text-xs">
            Après connexion ou inscription :{" "}
            <span className="font-medium text-neutral-700">{loginRedirect}</span>
          </p>
        )}

        <p className="sr-only" aria-live="polite">
          {mode === "login" ? "Mode connexion" : "Mode inscription"}
        </p>

        <div
          className={cn("mt-3 sm:mt-4", cardShell)}
          role="region"
          aria-label="Authentification NovaShop"
        >
          <div className="flex min-h-0 flex-col md:flex-row">
            <div
              className={cn(
                "flex shrink-0 flex-col items-center justify-center px-4 py-4 text-center text-white sm:px-6 sm:py-5 md:hidden",
                gradientPanel,
              )}
            >
              {mode === "login" ? (
                <>
                  <h3 className="text-xl font-bold">Bonjour !</h3>
                  <p className="mt-2 text-sm text-white/90">Créez votre compte NovaShop.</p>
                  <button type="button" onClick={goSignup} className="mt-5 rounded-full border-2 border-white px-8 py-2.5 text-xs font-bold uppercase text-white">
                    S’inscrire
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold">Content de vous revoir</h3>
                  <p className="mt-2 text-sm text-white/90">Connectez-vous à votre espace.</p>
                  <button type="button" onClick={goLogin} className="mt-5 rounded-full border-2 border-white px-8 py-2.5 text-xs font-bold uppercase text-white">
                    Se connecter
                  </button>
                </>
              )}
            </div>

            <div className={cn(columnClass, mode === "signup" && "hidden md:flex")}>
              <div
                className={cn(
                  "transition-opacity duration-300",
                  mode === "signup" && "pointer-events-none opacity-25 md:opacity-30",
                )}
              >
                <h2 className="text-center text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl">
                  Connexion
                </h2>
                <div className="mt-3 sm:mt-4">
                  <SocialRow />
                </div>
                <p className="mt-3 text-center text-[11px] font-medium text-neutral-400 sm:text-xs">
                  ou utilisez votre compte
                </p>
                <form
                  className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3"
                  onSubmit={handleSubmitLogin}
                >
                  <FormInput
                    id="login-email"
                    name="email"
                    type="email"
                    label="Email"
                    autoComplete="email"
                    disabled={pending}
                  />
                  <div className="relative">
                    <label htmlFor="login-password" className="sr-only">
                      Mot de passe
                    </label>
                    <input
                      id="login-password"
                      name="password"
                      type={showLoginPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Mot de passe"
                      disabled={pending}
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-4 pr-11 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 disabled:opacity-50 sm:h-12"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 hover:bg-neutral-200/80 hover:text-neutral-700"
                      aria-label={
                        showLoginPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"
                      }
                      onClick={() => setShowLoginPassword((v) => !v)}
                    >
                      {showLoginPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                  <p className="text-center">
                    <button
                      type="button"
                      className="text-[11px] font-medium text-neutral-500 underline-offset-2 hover:text-nova-800 hover:underline sm:text-xs"
                    >
                      Mot de passe oublié ?
                    </button>
                  </p>
                  {mode === "login" && displayMessage ? (
                    <p
                      className={cn(
                        "rounded-xl px-3 py-2 text-center text-[11px] ring-1 sm:text-xs",
                        displayMessage.kind === "ok"
                          ? "bg-emerald-50 text-emerald-900 ring-emerald-800/20"
                          : "bg-nova-surface text-nova-900 ring-nova-800/20",
                      )}
                    >
                      {displayMessage.text}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    disabled={pending}
                    className={cn(
                      "h-11 w-full rounded-full text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-nova-900/25 transition-[transform,box-shadow] hover:shadow-xl hover:shadow-nova-900/30 active:scale-[0.99] sm:h-12 sm:text-sm",
                      "bg-gradient-to-r from-nova-900 to-nova-700 hover:from-nova-800 hover:to-nova-700",
                      "disabled:opacity-60",
                    )}
                  >
                    {pending ? "Connexion…" : "Se connecter"}
                  </button>
                </form>
              </div>
            </div>

            <div
              className={cn(
                columnClass,
                "border-t border-neutral-100 md:border-l md:border-t-0 md:border-neutral-100",
                mode === "login" && "hidden md:flex",
              )}
            >
              <div
                className={cn(
                  "transition-opacity duration-300",
                  mode === "login" && "pointer-events-none opacity-25 md:opacity-30",
                )}
              >
                <h2 className="text-center text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl">
                  Créer un compte
                </h2>
                <div className="mt-3 sm:mt-4">
                  <SocialRow />
                </div>
                <p className="mt-3 text-center text-[11px] font-medium text-neutral-400 sm:text-xs">
                  ou inscrivez-vous avec votre e-mail
                </p>
                <form
                  className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:gap-3"
                  onSubmit={handleSubmitSignup}
                >
                  <div className="relative">
                    <label htmlFor="signup-name" className="sr-only">
                      Nom
                    </label>
                    <UserRound className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-neutral-400 sm:size-5" />
                    <input
                      id="signup-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Nom complet"
                      disabled={pending}
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 disabled:opacity-50 sm:h-12 sm:pl-11"
                    />
                  </div>
                  <div className="relative">
                    <label htmlFor="signup-email" className="sr-only">
                      Email
                    </label>
                    <Mail className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-neutral-400 sm:size-5" />
                    <input
                      id="signup-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Email"
                      disabled={pending}
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 disabled:opacity-50 sm:h-12 sm:pl-11"
                    />
                  </div>
                  <div className="relative">
                    <label htmlFor="signup-password" className="sr-only">
                      Mot de passe
                    </label>
                    <Lock className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-neutral-400 sm:size-5" />
                    <input
                      id="signup-password"
                      name="password"
                      type={showSignupPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Mot de passe"
                      disabled={pending}
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-10 pr-11 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 disabled:opacity-50 sm:h-12 sm:pl-11"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 hover:bg-neutral-200/80 hover:text-neutral-700"
                      aria-label={
                        showSignupPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"
                      }
                      onClick={() => setShowSignupPassword((v) => !v)}
                    >
                      {showSignupPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>

                  {mode === "signup" && displayMessage ? (
                    <p
                      className={cn(
                        "shrink-0 rounded-xl px-3 py-2 text-center text-[11px] ring-1 sm:text-xs",
                        displayMessage.kind === "ok"
                          ? "bg-emerald-50 text-emerald-900 ring-emerald-800/20"
                          : "bg-nova-surface text-nova-900 ring-nova-800/20",
                      )}
                    >
                      {displayMessage.text}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    disabled={pending}
                    className={cn(
                      "mt-1 h-11 w-full shrink-0 rounded-full text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-nova-900/25 transition-[transform,box-shadow] hover:shadow-xl hover:shadow-nova-900/30 active:scale-[0.99] sm:h-12 sm:text-sm",
                      "bg-gradient-to-r from-nova-900 to-nova-700 hover:from-nova-800 hover:to-nova-700",
                      "disabled:opacity-60",
                    )}
                  >
                    {pending ? "Inscription…" : "S’inscrire"}
                  </button>
                </form>
              </div>
            </div>
          </div>

          <motion.div
            className={cn(
              "pointer-events-none absolute left-0 top-0 z-20 hidden w-full flex-col items-center justify-center px-6 text-center text-white sm:px-8 md:flex",
              "md:h-full md:w-1/2",
              gradientPanel,
            )}
            initial={false}
            animate={
              isDesktop
                ? { x: mode === "login" ? "100%" : "0%", y: "0%" }
                : { x: "0%", y: "0%" }
            }
            transition={slideTransition}
          >
            <div className="relative mx-auto max-w-[280px]">
              <AnimatePresence mode="wait" initial={false}>
                {mode === "login" ? (
                  <motion.div
                    key="promo-signup"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center"
                  >
                    <h3 className="text-2xl font-bold sm:text-3xl">Bonjour !</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-base">
                      Indiquez vos informations et commencez votre parcours avec NovaShop.
                    </p>
                    <button
                      type="button"
                      onClick={goSignup}
                      className="pointer-events-auto mt-8 rounded-full border-2 border-white bg-transparent px-10 py-3 text-xs font-bold uppercase tracking-widest text-white transition-[background-color,color,transform] hover:bg-white hover:text-nova-900 active:scale-[0.98] sm:mt-10 sm:text-sm"
                    >
                      S’inscrire
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="promo-login"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center"
                  >
                    <h3 className="text-2xl font-bold sm:text-3xl">Content de vous revoir</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-base">
                      Pour rester connecté, connectez-vous avec vos identifiants.
                    </p>
                    <button
                      type="button"
                      onClick={goLogin}
                      className="pointer-events-auto mt-8 rounded-full border-2 border-white bg-transparent px-10 py-3 text-xs font-bold uppercase tracking-widest text-white transition-[background-color,color,transform] hover:bg-white hover:text-nova-900 active:scale-[0.98] sm:mt-10 sm:text-sm"
                    >
                      Se connecter
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <p className="pointer-events-none absolute bottom-2 right-3 z-10 text-[10px] text-neutral-300">
            <Link href="/admin/login" className="pointer-events-auto text-neutral-400 hover:text-neutral-600 hover:underline">
              Admin
            </Link>
            {" · "}v0.1.0
          </p>
        </div>
      </div>
    </div>
  );
}
