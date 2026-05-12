"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";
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
}: {
  id: string;
  name: string;
  type?: string;
  label: string;
  autoComplete?: string;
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
        className="h-11 w-full rounded-xl border-0 bg-neutral-100 px-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 sm:h-12"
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
          className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-neutral-200 text-xs font-bold text-neutral-500 transition-colors hover:border-nova-700/50 hover:text-nova-800 sm:size-10 sm:text-sm"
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

export function AuthSplitPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const isDesktop = useIsDesktop();

  function goLogin() {
    setMode("login");
    setMessage(null);
  }

  function goSignup() {
    setMode("signup");
    setMessage(null);
  }

  function handleSubmitLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(
      "Connexion : branchez ici l’API d’authentification (JWT + refresh, .docs).",
    );
  }

  function handleSubmitSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(
      "Inscription : créez le compte côté serveur puis email de vérification (FR-001).",
    );
  }

  const slideTransition = { type: "spring" as const, stiffness: 300, damping: 32 };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-3 py-8 sm:px-4 sm:py-14">
      <div className="relative w-full max-w-4xl">
        <Link
          href="/"
          className="absolute -top-1 right-0 z-30 text-xs font-medium text-neutral-500 underline-offset-2 hover:text-neutral-900 hover:underline sm:-top-2"
        >
          ← Accueil
        </Link>

        <p className="sr-only" aria-live="polite">
          {mode === "login" ? "Mode connexion" : "Mode inscription"}
        </p>

        <div
          className="relative mt-7 min-h-[540px] overflow-hidden rounded-3xl bg-white shadow-2xl shadow-neutral-900/20 ring-1 ring-black/5 sm:mt-8 sm:min-h-[480px] md:mt-6 md:min-h-[460px]"
          role="region"
          aria-label="Authentification NovaShop"
        >
          {/* Formulaires — deux moitiés */}
          <div className="absolute inset-0 flex flex-col md:flex-row">
            {/* Connexion — gauche (haut sur mobile) */}
            <div
              className="relative flex min-h-[240px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 md:min-h-0 md:w-1/2 md:py-12 md:pl-8 md:pr-10 lg:pl-10 lg:pr-12"
            >
              <div
                className={cn(
                  "transition-opacity duration-300",
                  mode === "signup" && "pointer-events-none opacity-25 md:opacity-30",
                )}
              >
                <h2 className="text-center text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Connexion
                </h2>
                <div className="mt-5 sm:mt-6">
                  <SocialRow />
                </div>
                <p className="mt-4 text-center text-[11px] font-medium text-neutral-400 sm:text-xs">
                  ou utilisez votre compte
                </p>
                <form className="mt-5 space-y-3 sm:mt-6 sm:space-y-4" onSubmit={handleSubmitLogin}>
                  <FormInput id="login-email" name="email" type="email" label="Email" autoComplete="email" />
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
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-4 pr-11 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 sm:h-12"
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
                  {mode === "login" && message ? (
                    <p className="rounded-xl bg-nova-surface px-3 py-2 text-center text-[11px] text-nova-900 ring-1 ring-nova-800/20 sm:text-xs">
                      {message}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    className={cn(
                      "h-11 w-full rounded-full text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-nova-900/25 transition-[transform,box-shadow] hover:shadow-xl hover:shadow-nova-900/30 active:scale-[0.99] sm:h-12 sm:text-sm",
                      "bg-gradient-to-r from-nova-900 to-nova-700 hover:from-nova-800 hover:to-nova-700",
                    )}
                  >
                    Se connecter
                  </button>
                </form>
              </div>
            </div>

            {/* Inscription — droite (bas sur mobile) */}
            <div
              className="relative flex min-h-[240px] flex-1 flex-col justify-center border-t border-neutral-100 px-5 py-8 sm:px-8 sm:py-10 md:min-h-0 md:w-1/2 md:border-l md:border-t-0 md:border-neutral-100 md:py-12 md:pl-10 md:pr-8 lg:pl-12 lg:pr-10"
            >
              <div
                className={cn(
                  "transition-opacity duration-300",
                  mode === "login" && "pointer-events-none opacity-25 md:opacity-30",
                )}
              >
                <h2 className="text-center text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Créer un compte
                </h2>
                <div className="mt-5 sm:mt-6">
                  <SocialRow />
                </div>
                <p className="mt-4 text-center text-[11px] font-medium text-neutral-400 sm:text-xs">
                  ou inscrivez-vous avec votre e-mail
                </p>
                <form className="mt-5 space-y-3 sm:mt-6 sm:space-y-4" onSubmit={handleSubmitSignup}>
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
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 sm:h-12 sm:pl-11"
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
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 sm:h-12 sm:pl-11"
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
                      className="h-11 w-full rounded-xl border-0 bg-neutral-100 py-1 pl-10 pr-11 text-sm text-neutral-900 outline-none ring-1 ring-transparent transition-[box-shadow] placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-nova-800/35 sm:h-12 sm:pl-11"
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
                  {mode === "signup" && message ? (
                    <p className="rounded-xl bg-nova-surface px-3 py-2 text-center text-[11px] text-nova-900 ring-1 ring-nova-800/20 sm:text-xs">
                      {message}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    className={cn(
                      "h-11 w-full rounded-full text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-nova-900/25 transition-[transform,box-shadow] hover:shadow-xl hover:shadow-nova-900/30 active:scale-[0.99] sm:h-12 sm:text-sm",
                      "bg-gradient-to-r from-nova-900 to-nova-700 hover:from-nova-800 hover:to-nova-700",
                    )}
                  >
                    S’inscrire
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Panneau dégradé — glisse horizontalement (desktop) ou verticalement (mobile) */}
          <motion.div
            className={cn(
              "absolute left-0 top-0 z-20 flex w-full flex-col items-center justify-center px-6 text-center text-white sm:px-8",
              "h-1/2 md:h-full md:w-1/2",
              gradientPanel,
            )}
            initial={false}
            animate={
              isDesktop
                ? { x: mode === "login" ? "100%" : "0%", y: "0%" }
                : { x: "0%", y: mode === "login" ? "100%" : "0%" }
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
                      className="mt-8 rounded-full border-2 border-white bg-transparent px-10 py-3 text-xs font-bold uppercase tracking-widest text-white transition-[background-color,color,transform] hover:bg-white hover:text-nova-900 active:scale-[0.98] sm:mt-10 sm:text-sm"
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
                      className="mt-8 rounded-full border-2 border-white bg-transparent px-10 py-3 text-xs font-bold uppercase tracking-widest text-white transition-[background-color,color,transform] hover:bg-white hover:text-nova-900 active:scale-[0.98] sm:mt-10 sm:text-sm"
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
