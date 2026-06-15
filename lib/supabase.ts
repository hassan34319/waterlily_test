import "server-only";
import { createClient } from "@supabase/supabase-js";

// Admin client. The secret key (sb_secret_...) bypasses RLS, so this must never
// reach the browser. The `server-only` import above makes a client bundle fail
// loudly if anyone tries. Env vars are intentionally NOT prefixed with NEXT_PUBLIC.
const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY");
}

export const supabaseAdmin = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});
