import { LogoImg } from "./logo-img";

// Partners section (modeled on brainlabsdigital.com "Who are our partners?"):
// platform logo grid, then the AOTY award.
//
// Platform wordmarks sourced from Wikimedia Commons official brand SVGs and
// baked to white-on-transparent (same treatment as /clients logos).
// TODO(Reuben): confirm the platform list. Xiaohongshu was skipped (only a
// square app-icon exists as clean art). Official partner-program tiers go in
// the certifications block below (TikTok Marketing Partner added 2026-11-13).
//
// Award lockup uses the Marketing-Interactive "M" cube mark (cropped from the
// organiser's transparent event logo, year-free) with the award facts set in
// site type. Verified against the official 2025 winners list:
// https://awards.marketing-interactive.com/agency-of-the-year-sg/2025-winners/
// TODO(Reuben): swap in the official 2025 winner badge if we have the kit.

export const PLATFORMS = [
  { slug: "google", name: "Google" },
  { slug: "meta", name: "Meta" },
  { slug: "tiktok", name: "TikTok" },
] as const;

// Martech stack partners per Reuben/Wilfred (2026-08-11 review; Antsomi +
// AppsFlyer removed 2026-08-12).
export const MARTECH = [
  { slug: "customerio", name: "Customer.io" },
  { slug: "segment", name: "Segment" },
  { slug: "meiro", name: "Meiro" },
  { slug: "mixpanel", name: "Mixpanel" },
  { slug: "klaviyo", name: "Klaviyo" },
  { slug: "hubspot", name: "HubSpot" },
  { slug: "adjust", name: "Adjust" },
] as const;

// Certification badges per Reuben (2026-08-11): Google Partner (rebuilt from
// the legacy site's official badge art) and Meta Business Partner (Meta's
// current program branding, from Reuben's supplied image). Verification links
// carried over from the legacy site's linked badges. TikTok Marketing Partner
// added 2026-11-13 from Reuben's supplied lockup, linked to our TikTok
// Marketing Partners directory profile.
const CERTIFICATIONS = [
  { slug: "google-partner", name: "Google Partner", href: "https://partnersdirectory.withgoogle.com/partners/7322510971" },
  { slug: "meta-business-partner", name: "Meta Business Partner", href: "https://www.facebook.com/fbp" },
  {
    slug: "tiktok-marketing-partner",
    name: "TikTok Marketing Partner",
    href: "https://partners.tiktok.com/partner-details/7707223331488923700/pc/en",
  },
] as const;

// Quiet logo rows, centred: platforms, marketing technology, certifications,
// then the award.
export function Partners() {
  return (
    <section id="partners" aria-label="Partners and awards" className="bd k-white proof">
      <div className="in">
        <div className="quiet">
          <p className="eb">Partners</p>

          <ul aria-label="Media platform partners" className="plog lgx">
            {PLATFORMS.map((p) => (
              <li key={p.slug}>
                <LogoImg src={`/partners/${p.slug}.png`} alt={p.name} />
              </li>
            ))}
          </ul>

          <ul aria-label="Marketing technology partners" className="plog">
            {MARTECH.map((p) => (
              <li key={p.slug}>
                <LogoImg src={`/partners/${p.slug}.png`} alt={p.name} />
              </li>
            ))}
          </ul>

          <hr />

          <p className="eb">Proudly Certified By</p>
          <ul aria-label="Certifications" className="plog bd3">
            {CERTIFICATIONS.map((c) => (
              <li key={c.slug}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" title={`Verify: ${c.name}`}>
                  <LogoImg src={`/certifications/${c.slug}.png`} alt={c.name} />
                </a>
              </li>
            ))}
          </ul>
          <p className="lead">
            Awarded to agencies that demonstrate proven expertise to deliver
            strong campaign performance &amp; measurable client growth.
          </p>

          <hr />

          <div className="aw">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/awards/aoty-cube.png"
              alt="Marketing-Interactive Agency of the Year Awards"
              decoding="async"
              loading="lazy"
              className="cube"
            />
            <div>
              <p className="aw-t">Market Research Agency of the Year, Bronze</p>
              <p className="aw-s">Marketing-Interactive Agency of the Year Awards 2025, Singapore</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
