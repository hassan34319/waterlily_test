"use client";

import type { UseFormRegister } from "react-hook-form";
import type { Question, SurveyInput } from "@/lib/survey";

interface QuestionScreenProps {
  question: Question;
  register: UseFormRegister<SurveyInput>;
  error?: string;
  value: unknown;
}

const fieldClass =
  "w-full rounded-2xl border border-brand-100 bg-brand-50/40 px-5 py-4 text-lg text-plum outline-none transition placeholder:text-plum-soft/40 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export function QuestionScreen({
  question,
  register,
  error,
  value,
}: QuestionScreenProps) {
  const selectedValues = Array.isArray(value) ? value : [];
  const isChoice = question.type === "radio" || question.type === "multiselect";

  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-wider text-brand">
        {question.section}
      </span>

      <label
        htmlFor={question.name}
        className="mt-2 block text-2xl font-semibold text-plum sm:text-3xl"
      >
        {question.title}
      </label>

      {question.description ? (
        <p className="mt-2 text-base text-plum-soft">{question.description}</p>
      ) : null}

      <div className="mt-6">
        {question.type === "number" && (
          <input
            id={question.name}
            type="number"
            inputMode="numeric"
            placeholder={question.placeholder}
            autoFocus
            aria-invalid={Boolean(error)}
            className={fieldClass}
            {...register(question.name)}
          />
        )}

        {question.type === "select" && (
          <select
            id={question.name}
            aria-invalid={Boolean(error)}
            className={fieldClass}
            {...register(question.name)}
          >
            <option value="" disabled>
              Select an option
            </option>
            {question.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {isChoice && (
          <div className="grid gap-3">
            {question.options?.map((opt) => {
              const multi = question.type === "multiselect";
              const selected = multi
                ? selectedValues.includes(opt.value)
                : value === opt.value;

              return (
                <label
                  key={opt.value}
                  className={[
                    "flex cursor-pointer items-center justify-between rounded-2xl border px-5 py-4 text-lg transition",
                    selected
                      ? "border-brand bg-brand-50 text-plum"
                      : "border-brand-100 bg-white text-plum hover:border-brand-200 hover:bg-brand-50/40",
                  ].join(" ")}
                >
                  <span>{opt.label}</span>
                  <input
                    type={multi ? "checkbox" : "radio"}
                    value={opt.value}
                    className="sr-only"
                    {...register(question.name)}
                  />
                  <span
                    aria-hidden
                    className={[
                      "flex h-6 w-6 shrink-0 items-center justify-center border transition",
                      multi ? "rounded-md" : "rounded-full",
                      selected
                        ? "border-brand bg-brand"
                        : "border-brand-200 bg-white",
                    ].join(" ")}
                  >
                    {selected && (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {error ? (
        <p role="alert" className="mt-3 text-sm font-medium text-rose-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
