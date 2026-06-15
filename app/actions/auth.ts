"use server";

import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession } from "@/lib/session";
import { credentialsSchema, type AuthResult } from "@/lib/validation";

export async function signUp(
  _prev: AuthResult,
  formData: FormData,
): Promise<AuthResult> {
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const email = parsed.data.email.toLowerCase().trim();

  const { data: existing } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();
  if (existing) {
    return { error: "An account with that email already exists." };
  }

  const password_hash = await hashPassword(parsed.data.password);
  const { data: user, error } = await supabaseAdmin
    .from("users")
    .insert({ email, password_hash })
    .select("id")
    .single();
  if (error || !user) {
    return { error: "Could not create your account. Please try again." };
  }

  await createSession(user.id);
  redirect("/");
}

export async function signIn(
  _prev: AuthResult,
  formData: FormData,
): Promise<AuthResult> {
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  // Generic message so we never reveal which emails exist.
  if (!parsed.success) {
    return { error: "Invalid email or password." };
  }

  const email = parsed.data.email.toLowerCase().trim();
  const { data: user } = await supabaseAdmin
    .from("users")
    .select("id, password_hash")
    .eq("email", email)
    .maybeSingle();

  const ok = user
    ? await verifyPassword(parsed.data.password, user.password_hash)
    : false;
  if (!user || !ok) {
    return { error: "Invalid email or password." };
  }

  await createSession(user.id);
  redirect("/");
}

export async function signOut(): Promise<void> {
  await destroySession();
  redirect("/login");
}
