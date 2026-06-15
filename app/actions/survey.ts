"use server";

import { getCurrentUser } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { surveySchema, type SurveyValues } from "@/lib/survey";
import type { SaveResult } from "@/lib/validation";

export async function saveSurvey(values: SurveyValues): Promise<SaveResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { ok: false, error: "You need to be signed in to save." };
  }

  const parsed = surveySchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false, error: "Some answers look invalid." };
  }

  const d = parsed.data;

  // Map the form's field names onto the column names the function expects.
  const payload = {
    age: d.age,
    sex: d.sex,
    country: d.country,
    relationship_status: d.relationship,
    employment_status: d.employment,
    education_level: d.education,
    self_rated_health: d.health,
    smoking_status: d.smoking,
    activity_level: d.activity,
    daily_help: d.dailyHelp,
    family_history: d.familyHistory,
    income_band: d.income,
    savings_band: d.savings,
    debt_band: d.debt,
    housing_status: d.housing,
    dependents: d.dependents,
    conditions: d.conditions,
    coverage: d.coverage,
  };

  const { error } = await supabaseAdmin.rpc("save_survey", {
    p_user_id: user.id,
    p_data: payload,
  });
  if (error) {
    return { ok: false, error: "Could not save your responses." };
  }

  return { ok: true };
}
