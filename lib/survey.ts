import { z } from "zod";

// Localize this to your currency. The income/savings/debt bands are placeholders.
const CURRENCY = "$";

// Placeholder country list. `value` is the ISO code stored as a FK; `label` is shown.
export const COUNTRIES = [
  { value: "AU", label: "Australia" },
  { value: "BR", label: "Brazil" },
  { value: "CA", label: "Canada" },
  { value: "CN", label: "China" },
  { value: "FR", label: "France" },
  { value: "DE", label: "Germany" },
  { value: "IN", label: "India" },
  { value: "ID", label: "Indonesia" },
  { value: "IT", label: "Italy" },
  { value: "JP", label: "Japan" },
  { value: "MX", label: "Mexico" },
  { value: "NL", label: "Netherlands" },
  { value: "NG", label: "Nigeria" },
  { value: "PK", label: "Pakistan" },
  { value: "PH", label: "Philippines" },
  { value: "SA", label: "Saudi Arabia" },
  { value: "SG", label: "Singapore" },
  { value: "ZA", label: "South Africa" },
  { value: "KR", label: "South Korea" },
  { value: "ES", label: "Spain" },
  { value: "SE", label: "Sweden" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "GB", label: "United Kingdom" },
  { value: "US", label: "United States" },
  { value: "XX", label: "Other" },
] as const;

// Option `value`s must match the Postgres enum labels and reference codes exactly.
export const SEX_OPTIONS = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other or prefer not to say" },
] as const;

export const RELATIONSHIP_OPTIONS = [
  { value: "single", label: "Single" },
  { value: "partnered", label: "Married or partnered" },
  { value: "separated", label: "Divorced or separated" },
  { value: "widowed", label: "Widowed" },
] as const;

export const EMPLOYMENT_OPTIONS = [
  { value: "employed", label: "Employed" },
  { value: "self_employed", label: "Self-employed" },
  { value: "retired", label: "Retired" },
  { value: "not_working", label: "Not currently working" },
] as const;

export const EDUCATION_OPTIONS = [
  { value: "secondary", label: "Secondary school" },
  { value: "undergraduate", label: "Undergraduate degree" },
  { value: "postgraduate", label: "Postgraduate degree" },
  { value: "none", label: "None of these" },
] as const;

export const HEALTH_OPTIONS = [
  { value: "excellent", label: "Excellent" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
] as const;

// No "none" code here. Selecting none submits an empty set.
export const CONDITION_OPTIONS = [
  { value: "blood_pressure", label: "High blood pressure" },
  { value: "diabetes", label: "Diabetes" },
  { value: "heart_disease", label: "Heart disease" },
  { value: "cancer", label: "Cancer" },
  { value: "respiratory", label: "Respiratory condition" },
  { value: "arthritis", label: "Arthritis or joint problems" },
  { value: "none", label: "None of these" },
] as const;

export const SMOKING_OPTIONS = [
  { value: "never", label: "Never smoked" },
  { value: "former", label: "Former smoker" },
  { value: "current", label: "Current smoker" },
] as const;

export const ACTIVITY_OPTIONS = [
  { value: "rarely", label: "Rarely active" },
  { value: "light", label: "Lightly active" },
  { value: "moderate", label: "Moderately active" },
  { value: "very", label: "Very active" },
] as const;

export const DAILY_HELP_OPTIONS = [
  { value: "none", label: "No help needed" },
  { value: "some", label: "Some help" },
  { value: "significant", label: "Significant help" },
] as const;

export const FAMILY_HISTORY_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
] as const;

export const INCOME_OPTIONS = [
  { value: "under_25k", label: `Under ${CURRENCY}25k` },
  { value: "25_50k", label: `${CURRENCY}25k to ${CURRENCY}50k` },
  { value: "50_100k", label: `${CURRENCY}50k to ${CURRENCY}100k` },
  { value: "100_200k", label: `${CURRENCY}100k to ${CURRENCY}200k` },
  { value: "over_200k", label: `Over ${CURRENCY}200k` },
] as const;

export const SAVINGS_OPTIONS = [
  { value: "under_10k", label: `Under ${CURRENCY}10k` },
  { value: "10_50k", label: `${CURRENCY}10k to ${CURRENCY}50k` },
  { value: "50_200k", label: `${CURRENCY}50k to ${CURRENCY}200k` },
  { value: "200_500k", label: `${CURRENCY}200k to ${CURRENCY}500k` },
  { value: "over_500k", label: `Over ${CURRENCY}500k` },
] as const;

export const DEBT_OPTIONS = [
  { value: "none", label: "No debt" },
  { value: "under_10k", label: `Under ${CURRENCY}10k` },
  { value: "10_50k", label: `${CURRENCY}10k to ${CURRENCY}50k` },
  { value: "over_50k", label: `Over ${CURRENCY}50k` },
] as const;

export const HOUSING_OPTIONS = [
  { value: "own", label: "Own outright" },
  { value: "mortgage", label: "Paying a mortgage" },
  { value: "rent", label: "Renting" },
  { value: "other", label: "Other" },
] as const;

export const COVERAGE_OPTIONS = [
  { value: "health", label: "Health insurance" },
  { value: "life", label: "Life insurance" },
  { value: "ltc", label: "Long-term care insurance" },
  { value: "disability", label: "Disability insurance" },
  { value: "none", label: "None of these" },
] as const;

// Pulls option `value`s into a Zod-friendly tuple so schema and UI never drift.
const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

export const surveySchema = z.object({
  // Demographics
  age: z.coerce
    .number()
    .int("Enter your age in whole years")
    .min(18, "You need to be at least 18")
    .max(120, "Enter a valid age"),
  sex: z.enum(values(SEX_OPTIONS), { error: "Please choose an option" }),
  country: z.enum(values(COUNTRIES), { error: "Please choose your country" }),
  relationship: z.enum(values(RELATIONSHIP_OPTIONS), {
    error: "Please choose an option",
  }),
  employment: z.enum(values(EMPLOYMENT_OPTIONS), {
    error: "Please choose an option",
  }),
  education: z.enum(values(EDUCATION_OPTIONS), {
    error: "Please choose an option",
  }),

  // Health
  health: z.enum(values(HEALTH_OPTIONS), { error: "Please choose an option" }),
  conditions: z
    .array(z.string())
    .min(1, "Pick at least one, or choose None of these"),
  smoking: z.enum(values(SMOKING_OPTIONS), {
    error: "Please choose an option",
  }),
  activity: z.enum(values(ACTIVITY_OPTIONS), {
    error: "Please choose an option",
  }),
  dailyHelp: z.enum(values(DAILY_HELP_OPTIONS), {
    error: "Please choose an option",
  }),
  familyHistory: z.enum(values(FAMILY_HISTORY_OPTIONS), {
    error: "Please choose an option",
  }),

  // Finances
  income: z.enum(values(INCOME_OPTIONS), { error: "Please choose an option" }),
  savings: z.enum(values(SAVINGS_OPTIONS), {
    error: "Please choose an option",
  }),
  debt: z.enum(values(DEBT_OPTIONS), { error: "Please choose an option" }),
  housing: z.enum(values(HOUSING_OPTIONS), {
    error: "Please choose an option",
  }),
  dependents: z.coerce
    .number()
    .int("Enter a whole number")
    .min(0, "Can't be negative")
    .max(20, "That seems high"),
  coverage: z
    .array(z.string())
    .min(1, "Pick at least one, or choose None of these"),
});

export type SurveyInput = z.input<typeof surveySchema>;
export type SurveyValues = z.output<typeof surveySchema>;
export type SurveyField = keyof SurveyValues;

export type Question = {
  name: SurveyField;
  type: "number" | "select" | "radio" | "multiselect";
  section: "Demographics" | "Health" | "Finances";
  title: string;
  label: string; // short label for the summary screen
  description?: string;
  placeholder?: string;
  options?: readonly { value: string; label: string }[];
};

// Turns a stored value into a human label using the option config.
export function formatAnswer(q: Question, value: unknown): string {
  if (Array.isArray(value)) {
    if (value.length === 0) return "None";
    return value
      .map((v) => q.options?.find((o) => o.value === v)?.label ?? v)
      .join(", ");
  }
  if (q.options) {
    return (
      q.options.find((o) => o.value === value)?.label ?? String(value ?? "")
    );
  }
  return String(value ?? "");
}

export const questions: Question[] = [
  // Demographics
  {
    name: "age",
    type: "number",
    section: "Demographics",
    title: "How old are you?",
    label: "Age",
    description: "Age is the single strongest signal for what comes next.",
    placeholder: "45",
  },
  {
    name: "sex",
    type: "radio",
    section: "Demographics",
    title: "What is your sex?",
    label: "Sex",
    description: "Used for health and longevity modeling.",
    options: SEX_OPTIONS,
  },
  {
    name: "country",
    type: "select",
    section: "Demographics",
    title: "Which country do you live in?",
    label: "Country",
    description: "Care and living costs vary widely by country.",
    options: COUNTRIES,
  },
  {
    name: "relationship",
    type: "radio",
    section: "Demographics",
    title: "What's your relationship status?",
    label: "Relationship",
    description: "A partner often shapes both care and finances.",
    options: RELATIONSHIP_OPTIONS,
  },
  {
    name: "employment",
    type: "radio",
    section: "Demographics",
    title: "What's your employment status?",
    label: "Employment",
    description: "This helps us project your income path.",
    options: EMPLOYMENT_OPTIONS,
  },
  {
    name: "education",
    type: "radio",
    section: "Demographics",
    title: "What's your highest level of education?",
    label: "Education",
    description: "A useful proxy for long-run income and health.",
    options: EDUCATION_OPTIONS,
  },

  // Health
  {
    name: "health",
    type: "radio",
    section: "Health",
    title: "How would you rate your overall health?",
    label: "Overall health",
    options: HEALTH_OPTIONS,
  },
  {
    name: "conditions",
    type: "multiselect",
    section: "Health",
    title: "Do you have any of these conditions?",
    label: "Conditions",
    description: "Select all that apply.",
    options: CONDITION_OPTIONS,
  },
  {
    name: "smoking",
    type: "radio",
    section: "Health",
    title: "Do you smoke?",
    label: "Smoking",
    options: SMOKING_OPTIONS,
  },
  {
    name: "activity",
    type: "radio",
    section: "Health",
    title: "How active are you in a typical week?",
    label: "Activity level",
    options: ACTIVITY_OPTIONS,
  },
  {
    name: "dailyHelp",
    type: "radio",
    section: "Health",
    title: "Do you need help with daily activities?",
    label: "Daily activities",
    description: "Things like dressing, cooking, or getting around.",
    options: DAILY_HELP_OPTIONS,
  },
  {
    name: "familyHistory",
    type: "radio",
    section: "Health",
    title: "Any family history of serious chronic illness?",
    label: "Family history",
    options: FAMILY_HISTORY_OPTIONS,
  },

  // Finances
  {
    name: "income",
    type: "radio",
    section: "Finances",
    title: "What's your annual household income?",
    label: "Annual income",
    options: INCOME_OPTIONS,
  },
  {
    name: "savings",
    type: "radio",
    section: "Finances",
    title: "How much do you have in savings and investments?",
    label: "Savings",
    options: SAVINGS_OPTIONS,
  },
  {
    name: "debt",
    type: "radio",
    section: "Finances",
    title: "How much debt do you carry?",
    label: "Debt",
    options: DEBT_OPTIONS,
  },
  {
    name: "housing",
    type: "radio",
    section: "Finances",
    title: "What's your housing situation?",
    label: "Home",
    options: HOUSING_OPTIONS,
  },
  {
    name: "dependents",
    type: "number",
    section: "Finances",
    title: "How many people depend on you financially?",
    label: "Dependents",
    description: "Enter 0 if none.",
    placeholder: "0",
  },
  {
    name: "coverage",
    type: "multiselect",
    section: "Finances",
    title: "Which types of insurance do you have?",
    label: "Insurance",
    description: "Select all that apply.",
    options: COVERAGE_OPTIONS,
  },
];
