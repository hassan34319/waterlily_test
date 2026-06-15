"use client";

import { motion } from "motion/react";
import { questions, type Question, type SurveyValues } from "@/lib/survey";

function formatValue(q: Question, value: unknown): string {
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

export function SurveyComplete({ data }: { data: SurveyValues }) {
  const rows = questions.map((q) => ({
    label: q.label,
    value: formatValue(q, data[q.name]),
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-3xl border border-brand-100 bg-white p-8 shadow-[0_20px_60px_-30px_rgba(55,44,119,0.45)] sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.5"
        >
          <path
            d="M5 13l4 4L19 7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h2 className="mt-6 text-center text-2xl font-semibold text-plum sm:text-3xl">
        Here's your profile
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-center text-plum-soft">
        We'll use this to project your health and finances over the next few
        years. Nothing has been sent anywhere yet.
      </p>

      <dl className="mt-8 divide-y divide-brand-100">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-6 py-3"
          >
            <dt className="text-sm text-plum-soft">{row.label}</dt>
            <dd className="text-right font-medium text-plum">{row.value}</dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}
