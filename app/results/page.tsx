import Image from "next/image";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/actions/auth";
import { getResponses, buildResponseRows } from "@/lib/responses";
import { ResultsView } from "@/components/survey/results-view";

export default async function ResultsPage() {
  const user = await requireUser();
  const responses = await getResponses(user.id);

  // No saved responses yet, so send them to fill the form.
  if (!responses) redirect("/survey");

  const rows = buildResponseRows(responses);
  const updatedAt = responses.demographics.updated_at
    ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
        new Date(responses.demographics.updated_at),
      )
    : undefined;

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
        <ResultsView rows={rows} updatedAt={updatedAt} />
      </div>
    </main>
  );
}
