import "server-only";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "node:crypto";
import { supabaseAdmin } from "./supabase";

const COOKIE = "session";
const TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// We store only the hash of the token. A database leak then never exposes a
// usable session, and the raw token lives only in the httpOnly cookie.
function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + TTL_MS);

  const { error } = await supabaseAdmin.from("sessions").insert({
    user_id: userId,
    token_hash: hashToken(token),
    expires_at: expiresAt.toISOString(),
  });
  if (error) throw error;

  const cookieStore = await cookies();
  cookieStore.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function getSessionUserId(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE)?.value;
  if (!token) return null;

  const tokenHash = hashToken(token);
  const { data } = await supabaseAdmin
    .from("sessions")
    .select("user_id, expires_at")
    .eq("token_hash", tokenHash)
    .maybeSingle();

  if (!data) return null;

  if (new Date(data.expires_at) < new Date()) {
    await supabaseAdmin.from("sessions").delete().eq("token_hash", tokenHash);
    return null;
  }
  return data.user_id;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE)?.value;
  if (token) {
    await supabaseAdmin
      .from("sessions")
      .delete()
      .eq("token_hash", hashToken(token));
    cookieStore.delete(COOKIE);
  }
}
