"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "novashop_admin";

function isPasswordValid(password: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (secret) return password === secret;
  return password === "admin";
}

export async function adminLogin(
  _prev: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string } | undefined> {
  const password = String(formData.get("password") ?? "");
  if (!password) {
    return { error: "Mot de passe requis." };
  }
  if (!isPasswordValid(password)) {
    return { error: "Mot de passe incorrect." };
  }

  const jar = await cookies();
  jar.set(COOKIE, "1", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 8,
    secure: process.env.NODE_ENV === "production",
  });

  redirect("/admin");
}

export async function adminLogout() {
  const jar = await cookies();
  jar.delete(COOKIE);
  redirect("/admin/login");
}
