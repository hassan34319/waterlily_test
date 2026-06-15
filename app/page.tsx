import Image from "next/image";
import { SurveyForm } from "@/components/survey/survey-form";

export default function Home() {
  return (
    <main className="min-h-dvh bg-gradient-to-b from-brand-50 to-white px-4 py-10 sm:py-16">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <Image
          src="/waterlily.svg"
          alt="Waterlily"
          width={170}
          height={52}
          priority
          className="mb-10"
        />
        <SurveyForm />
      </div>
    </main>
  );
}
