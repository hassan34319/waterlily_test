import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [demographics, health, finances, conditions, coverage] =
    await Promise.all([
      supabaseAdmin
        .from("demographics")
        .select("*, countries(code, name)")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabaseAdmin
        .from("health_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabaseAdmin
        .from("financial_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabaseAdmin
        .from("user_conditions")
        .select("conditions(code, label)")
        .eq("user_id", user.id),
      supabaseAdmin
        .from("user_coverage")
        .select("coverage_types(code, label)")
        .eq("user_id", user.id),
    ]);

  return NextResponse.json({
    demographics: demographics.data,
    health: health.data,
    finances: finances.data,
    conditions: (conditions.data ?? []).map((r) => r.conditions),
    coverage: (coverage.data ?? []).map((r) => r.coverage_types),
  });
}
