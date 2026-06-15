"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  questions,
  surveySchema,
  type SurveyInput,
  type SurveyValues,
} from "@/lib/survey";
import { saveSurvey } from "@/app/actions/survey";
import { ProgressBar } from "./progress-bar";
import { QuestionScreen } from "./question-screen";

export function SurveyForm() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [navigating, setNavigating] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    watch,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SurveyInput, unknown, SurveyValues>({
    resolver: zodResolver(surveySchema),
    defaultValues: { age: "", dependents: "", conditions: [], coverage: [] },
    mode: "onTouched",
  });

  const total = questions.length;
  const question = questions[step];
  const isLast = step === total - 1;

  const onSubmit = async (data: SurveyValues) => {
    setSubmitError(null);
    const result = await saveSurvey(data);
    if (result.ok) {
      setNavigating(true);
      router.replace("/results");
    } else {
      setSubmitError(result.error);
    }
  };

  const handleNext = async () => {
    const valid = await trigger(question.name);
    if (!valid) return;

    if (isLast) {
      await handleSubmit(onSubmit)();
      return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step === 0) return;
    setDirection(-1);
    setStep((s) => s - 1);
  };

  // Enter advances rather than submitting the form early.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      void handleNext();
    }
  };

  const busy = isSubmitting || navigating;

  const offset = reduceMotion ? 0 : 40;
  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? offset : -offset, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -offset : offset, opacity: 0 }),
  };

  return (
    <div
      onKeyDown={onKeyDown}
      className="w-full rounded-3xl border border-brand-100 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(55,44,119,0.45)] sm:p-10"
    >
      <ProgressBar current={step + 1} total={total} />

      <div className="relative mt-8 min-h-[260px]">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <QuestionScreen
              question={question}
              register={register}
              error={errors[question.name]?.message as string | undefined}
              value={watch(question.name)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {submitError ? (
        <p role="alert" className="mt-6 text-sm font-medium text-rose-600">
          {submitError}
        </p>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 0 || busy}
          className="rounded-full px-5 py-3 text-sm font-medium text-plum-soft transition hover:bg-brand-50 disabled:pointer-events-none disabled:opacity-0"
        >
          Back
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={busy}
          className="rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-60"
        >
          {isLast ? (busy ? "Saving..." : "See my results") : "Continue"}
        </button>
      </div>
    </div>
  );
}
