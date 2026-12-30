// The 7 service lines and Growth/Technology split per CPMG-Positioning-v3.pdf
// (Reuben's CPMG folder) — the same doc behind the navy/teal practice split.
export const GROWTH = [
  "Performance Marketing",
  "Search & Social",
  "Content & Creative",
  "Brand & Identity",
] as const;

export const TECHNOLOGY = [
  "Marketing Technology",
  "Web & Product",
  "Data & Intelligence",
  "AI Strategy & Consulting",
] as const;

export function Services() {
  return (
    <section id="services" className="bd k-white serv">
      <div className="in">
        <p className="eb">What We Do</p>
        <h2>We don&rsquo;t just offer services. We engineer outcomes.</h2>
        <div className="duo">
          <ServiceBlock label="Growth" tone="gr" items={GROWTH} />
          <ServiceBlock label="Technology" tone="te" items={TECHNOLOGY} />
        </div>
      </div>
    </section>
  );
}

// One colour block per practice: Growth on navy, Technology on light cyan.
function ServiceBlock({
  label,
  tone,
  items,
}: {
  label: string;
  tone: "gr" | "te";
  items: readonly string[];
}) {
  return (
    <div className={`blk ${tone}`}>
      <h3>{label}</h3>
      <i aria-hidden="true" />
      <ul>
        {items.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
