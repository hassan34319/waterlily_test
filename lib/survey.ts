import { z } from "zod";

// Localize this to your currency. The income/savings bands below are
// placeholders. Swap the symbol and the thresholds for your market.
const CURRENCY = "$";

// Placeholder country list. Drop in a full list (or a package like
// `country-list`) when you're ready. Values double as labels here.
export const COUNTRIES = [
  "Australia",
  "Brazil",
  "Canada",
  "China",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Mexico",
  "Netherlands",
  "Nigeria",
  "Pakistan",
  "Philippines",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Other",
] as const;

// Option sets. Keep `value` stable (your model reads these); `label` is shown.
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
  { value: "self-employed", label: "Self-employed" },
  { value: "retired", label: "Retired" },
  { value: "not-working", label: "Not currently working" },
] as const;

export const HEALTH_OPTIONS = [
  { value: "excellent", label: "Excellent" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
] as const;

export const CONDITION_OPTIONS = [
  { value: "blood-pressure", label: "High blood pressure" },
  { value: "diabetes", label: "Diabetes" },
  { value: "heart-disease", label: "Heart disease" },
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

export const INCOME_OPTIONS = [
  { value: "under-25k", label: `Under ${CURRENCY}25k` },
  { value: "25-50k", label: `${CURRENCY}25k to ${CURRENCY}50k` },
  { value: "50-100k", label: `${CURRENCY}50k to ${CURRENCY}100k` },
  { value: "100-200k", label: `${CURRENCY}100k to ${CURRENCY}200k` },
  { value: "over-200k", label: `Over ${CURRENCY}200k` },
] as const;

export const SAVINGS_OPTIONS = [
  { value: "under-10k", label: `Under ${CURRENCY}10k` },
  { value: "10-50k", label: `${CURRENCY}10k to ${CURRENCY}50k` },
  { value: "50-200k", label: `${CURRENCY}50k to ${CURRENCY}200k` },
  { value: "200-500k", label: `${CURRENCY}200k to ${CURRENCY}500k` },
  { value: "over-500k", label: `Over ${CURRENCY}500k` },
] as const;

export const HOME_OPTIONS = [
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

// Pulls the `value` strings off an options array into a Zod-friendly tuple,
// so the schema and the UI options never drift apart.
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
  country: z.string().min(1, "Please choose your country"),
  relationship: z.enum(values(RELATIONSHIP_OPTIONS), {
    error: "Please choose an option",
  }),
  employment: z.enum(values(EMPLOYMENT_OPTIONS), {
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

  // Finances
  income: z.enum(values(INCOME_OPTIONS), { error: "Please choose an option" }),
  savings: z.enum(values(SAVINGS_OPTIONS), {
    error: "Please choose an option",
  }),
  homeownership: z.enum(values(HOME_OPTIONS), {
    error: "Please choose an option",
  }),
  coverage: z
    .array(z.string())
    .min(1, "Pick at least one, or choose None of these"),
});

// `input` is what the form holds (age arrives as a string), `output` is the
// validated, coerced result you get on submit.
export type SurveyInput = z.input<typeof surveySchema>;
export type SurveyValues = z.output<typeof surveySchema>;
export type SurveyField = keyof SurveyValues;

export type Question = {
  name: SurveyField;
  type: "number" | "select" | "radio" | "multiselect";
  section: "Demographics" | "Health" | "Finances";
  title: string;
  label: string; // short label used on the summary screen
  description?: string;
  placeholder?: string;
  options?: readonly { value: string; label: string }[];
  selectOptions?: readonly string[];
};

// The whole flow is driven by this array. Reorder, add, or remove freely.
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
    selectOptions: COUNTRIES,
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
    name: "homeownership",
    type: "radio",
    section: "Finances",
    title: "What's your housing situation?",
    label: "Home",
    options: HOME_OPTIONS,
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
