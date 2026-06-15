import Link from "next/link";
import type { ResponseRow } from "@/lib/responses";

const SECTIONS = ["Demographics", "Health", "Finances"] as const;

export function ResultsView({
  rows,
  updatedAt,
}: {
  rows: ResponseRow[];
  updatedAt?: string;
}) {
  return (
    <div className="w-full rounded-3xl border border-brand-100 bg-white p-8 shadow-[0_20px_60px_-30px_rgba(55,44,119,0.45)] sm:p-10">
      <h1 className="text-2xl font-semibold text-plum sm:text-3xl">
        Your profile
      </h1>
      <p className="mt-1 text-sm text-plum-soft">
        {updatedAt ? `Last updated ${updatedAt}. ` : ""}This is what we have on
        file for your projection.
      </p>

      <div className="mt-8 space-y-8">
        {SECTIONS.map((section) => {
          const sectionRows = rows.filter((r) => r.section === section);
          if (sectionRows.length === 0) return null;
          return (
            <div key={section}>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-brand">
                {section}
              </h2>
              <dl className="mt-2 divide-y divide-brand-100">
                {sectionRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-6 py-3"
                  >
                    <dt className="text-sm text-plum-soft">{row.label}</dt>
                    <dd className="text-right font-medium text-plum">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>

      <Link
        href="/survey"
        className="mt-10 block w-full rounded-full bg-brand px-8 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        Replace my answers
      </Link>
    </div>
  );
}
