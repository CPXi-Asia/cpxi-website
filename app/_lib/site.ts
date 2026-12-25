// Single source of truth for facts repeated across metadata, JSON-LD and
// llms.txt. Search and AI engines cross-check these, so keep them identical
// everywhere (directory listings, LinkedIn, press) too.
export const SITE_URL = "https://www.cpxi-asia.com";
export const SITE_NAME = "CPXi Asia";
export const CONTACT_EMAIL = "hello@cpxi-asia.com";
export const TAGLINE = "Performance marketing and technology for brands across Asia";
// Current until the office move in January 2027; update here, in the Google
// Business Profile and on directory listings on the same day.
export const STREET_ADDRESS = "60 Paya Lebar Road, #08-20 Paya Lebar Square";
export const POSTAL_CODE = "409051";
export const ADDRESS = `${STREET_ADDRESS}, Singapore ${POSTAL_CODE}`;

// Converged from public sources (2026-10-14): Jakarta office launched early
// 2014 (ACN/Antara press release, 5 May 2014), CPXI Singapore Pte. Ltd.
// registered 16 Sep 2014 (ACRA). Self-reported "2013" on LinkedIn/The Manifest
// is the outlier. Phrase tenure as "since 2014" rather than "N years" so the
// copy never goes stale.
export const FOUNDING_YEAR = 2014;
export const DESCRIPTION = `A Singapore-headquartered digital agency with offices in Indonesia and Malaysia, founded in ${FOUNDING_YEAR}. Performance marketing and marketing technology for brands across Asia.`;
