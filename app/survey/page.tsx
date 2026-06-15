import Image from "next/image";
import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/actions/auth";
import { SurveyForm } from "@/components/survey/survey-form";

export default async function SurveyPage() {
  await requireUser();

  return (
    <main className="min-h-dvh bg-gradient-to-b from-brand-50 to-white px-4 py-10 sm:py-16">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div className="mb-10 flex w-full items-center justify-between">
          <Image
            src="/waterlily.svg"
            alt="Waterlily"
            width={150}
            height={46}
            priority
          />
          <form action={signOut}>
            <button
              type="submit"
              className="text-sm font-medium text-plum-soft transition hover:text-brand"
            >
              Sign out
            </button>
          </form>
        </div>
        <SurveyForm />
      </div>
    </main>
  );
}
