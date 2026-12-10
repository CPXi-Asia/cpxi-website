import { FOUNDING_YEAR } from "../_lib/site";

// Key facts shown on the home page and in llms.txt. Every value here is
// already public (ACRA/press for founding, partner directories for
// certifications). No "as of" date on purpose, so it never needs bumping.
export const AT_A_GLANCE = [
  { term: "Founded", value: String(FOUNDING_YEAR) },
  { term: "Headquarters", value: "Singapore" },
  { term: "Offices", value: "Singapore, Indonesia, Malaysia" },
  { term: "Certified", value: "Google Partner, Meta Business Partner, TikTok Marketing Partner" },
] as const;

export function Facts() {
  return (
    <section
      aria-labelledby="facts-heading"
      className="border-t border-surface-border px-6 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl">
        <p
          id="facts-heading"
          className="text-center text-sm font-medium uppercase tracking-wider text-muted sm:text-base"
        >
          At a glance
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 text-center md:grid-cols-4">
          {AT_A_GLANCE.map((f) => (
            <div key={f.term}>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                {f.term}
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-foreground">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
