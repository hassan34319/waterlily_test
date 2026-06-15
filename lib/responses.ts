import "server-only";
import { supabaseAdmin } from "./supabase";
import { questions, formatAnswer, type SurveyField } from "./survey";

type Demographics = {
  age: number;
  sex: string;
  relationship_status: string;
  employment_status: string;
  education_level: string;
  updated_at: string;
  countries: { code: string; name: string } | null;
};

type Health = {
  self_rated_health: string;
  smoking_status: string;
  activity_level: string;
  daily_help: string;
  family_history: string;
} | null;

type Finances = {
  income_band: string;
  savings_band: string;
  debt_band: string;
  housing_status: string;
  dependents: number;
} | null;

type Tag = { code: string; label: string };

export type UserResponses = {
  demographics: Demographics;
  health: Health;
  finances: Finances;
  conditions: Tag[];
  coverage: Tag[];
};

// Cheap check used by the "/" dispatcher to decide where to send the user.
export async function hasSubmission(userId: string): Promise<boolean> {
  const { data } = await supabaseAdmin
    .from("demographics")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  return Boolean(data);
}

export async function getResponses(
  userId: string,
): Promise<UserResponses | null> {
  const [demographics, health, finances, conditions, coverage] =
    await Promise.all([
      supabaseAdmin
        .from("demographics")
        .select("*, countries(code, name)")
        .eq("user_id", userId)
        .maybeSingle(),
      supabaseAdmin
        .from("health_profiles")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle(),
      supabaseAdmin
        .from("financial_profiles")
        .select("*")
        .eq("user_id", userId)
        .maybeSingle(),
      supabaseAdmin
        .from("user_conditions")
        .select("conditions(code, label)")
        .eq("user_id", userId),
      supabaseAdmin
        .from("user_coverage")
        .select("coverage_types(code, label)")
        .eq("user_id", userId),
    ]);

  if (!demographics.data) return null;

  return {
    demographics: demographics.data as unknown as Demographics,
    health: (health.data as unknown as Health) ?? null,
    finances: (finances.data as unknown as Finances) ?? null,
    conditions: (
      (conditions.data ?? []) as Array<{ conditions: Tag[] }>
    ).flatMap((r) => r.conditions),
    coverage: (
      (coverage.data ?? []) as Array<{ coverage_types: Tag[] }>
    ).flatMap((r) => r.coverage_types),
  };
}

export type ResponseRow = { section: string; label: string; value: string };

// Maps the normalized DB shape back onto the question config so we can reuse
// the same labels and formatting the survey uses.
export function buildResponseRows(r: UserResponses): ResponseRow[] {
  const d = r.demographics;
  const h = r.health;
  const f = r.finances;

  const byField: Record<SurveyField, unknown> = {
    age: d.age,
    sex: d.sex,
    country: d.countries?.code,
    relationship: d.relationship_status,
    employment: d.employment_status,
    education: d.education_level,
    health: h?.self_rated_health,
    conditions: r.conditions.map((c) => c.code),
    smoking: h?.smoking_status,
    activity: h?.activity_level,
    dailyHelp: h?.daily_help,
    familyHistory: h?.family_history,
    income: f?.income_band,
    savings: f?.savings_band,
    debt: f?.debt_band,
    housing: f?.housing_status,
    dependents: f?.dependents,
    coverage: r.coverage.map((c) => c.code),
  };

  return questions.map((q) => ({
    section: q.section,
    label: q.label,
    value: formatAnswer(q, byField[q.name]),
  }));
}
