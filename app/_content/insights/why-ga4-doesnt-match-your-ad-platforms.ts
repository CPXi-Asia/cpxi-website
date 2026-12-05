import type { Insight } from "../../_lib/insights";

// Drawn from Google Analytics, Google Ads and Google tag platform help pages,
// Meta's Marketing API reference, WebKit's tracking prevention documentation
// and the PDPC's advisory guidelines (all checked December 2026), plus the
// GA4/GTM set-up and audit approach on the performance marketing service page.
const insight: Insight = {
  slug: "why-ga4-doesnt-match-your-ad-platforms",
  title: "Why doesn't GA4 match your ad platforms, and what should you fix?",
  metaTitle: "Why GA4 Doesn't Match Your Ad Platforms | CPXi Asia",
  metaDescription:
    "Why Google Ads, Meta and GA4 report different conversions, which gaps are normal, which mean tracking is broken, and an audit checklist to fix them in order.",
  answer:
    "GA4 and your ad platforms count conversions differently, so some gap is normal. Google Ads and Meta credit their own ads, use their own conversion windows and dates, and include view-through and modelled conversions that GA4 never sees. A large or sudden gap usually means broken tracking: missing or duplicate tags, consent set up wrongly, or redirects that strip click IDs. Optimise each platform on its own numbers, compare channels in GA4, and treat backend sales as the truth.",
  keyPoints: [
    "Google Ads, Meta and GA4 use different attribution rules, windows and reporting dates, so their totals rarely match.",
    "A large, sudden or growing gap usually points to a tracking fault, such as duplicate tags, a badly configured cookie banner or redirects that strip click IDs.",
    "Cookie consent, ad blockers and Safari's tracking prevention mean no tool sees every conversion.",
    "There is no official \"normal\" gap, so set your own baseline by comparing each source with backend sales over several weeks.",
    "Optimise inside each platform on its own numbers, compare channels in GA4, and use backend sales or CRM data as the ground truth.",
  ],
  sections: [
    {
      heading: "Why do Google Ads, Meta and GA4 report different conversion numbers?",
      paragraphs: [
        "Each tool answers a different question. Google Ads and Meta count conversions after their own ads. GA4 decides which channel gets credit. Even with perfect tracking, totals differ:",
      ],
      items: [
        { name: "Attribution model", detail: "GA4 shares credit across channels. As of December 2026 it offers data-driven, paid and organic last click, and Google paid channels last click. Google Ads and Meta credit only their own ads, so a sale touched by both is claimed twice." },
        { name: "Conversion windows", detail: "Google Ads can report a conversion up to 90 days after a click, depending on settings. GA4's default lookback for most key events is 90 days. Meta's default window is 7 days after a click or 1 day after a view." },
        { name: "View-through versus click-through", detail: "Meta's default counts people who saw an ad and bought within a day without clicking. GA4 only sees visits to your site, so it cannot credit an ad that was only viewed." },
        { name: "Date of click versus date of conversion", detail: "Google Ads reports a conversion on the day of the click unless you add its \"by conv. time\" columns. Meta can report against the day the ad was seen or the day of the conversion. GA4 uses the day of the conversion." },
        { name: "Cross-device and modelled conversions", detail: "Google Ads models conversions where someone clicks on one device and buys on another." },
        { name: "Clicks versus sessions", detail: "A platform counts every click. GA4 only records a session if the page loads and the tag fires, so slow pages and blocked tags lose sessions." },
        { name: "Time zones and currency", detail: "If the ad account, GA4 property and store use different time zones or currencies, daily totals and revenue will not line up." },
      ],
      after: [
        "Google also advises allowing 24–48 hours for Google Ads and Google Analytics data to sync before comparing them.",
      ],
    },
    {
      heading: "Which differences mean your tracking is broken?",
      paragraphs: [
        "Legitimate differences stay fairly steady. Faults show up as sudden jumps, impossible numbers or traffic credited to the wrong source.",
      ],
      table: {
        columns: ["Symptom", "Likely cause", "Fix"],
        rows: [
          ["GA4 shows more purchases or leads than your backend", "A tag or event fires twice, for example from site code and Google Tag Manager", "Find duplicates with Google Tag Assistant; fire each conversion once"],
          ["Conversions fall sharply from one date", "A site release, new checkout or new cookie banner removed or blocked a tag", "Match the date to recent changes and retest every conversion step"],
          ["Sales credited to a payment gateway or booking engine", "Buyers return from a third-party domain, starting a new referral session", "Add those domains to GA4's unwanted referrals"],
          ["Your own domain appears as a referral", "Cross-domain measurement is not set up", "Configure your domains in GA4 and check the _gl parameter survives each link"],
          ["Google Ads traffic shows as direct or organic", "Auto-tagging is off, or a redirect drops the gclid click ID", "Turn on auto-tagging and confirm the gclid reaches the landing page"],
          ["Social or email traffic shows as direct or (not set)", "Missing or inconsistent UTM tags", "Use one UTM naming convention for every link"],
          ["GA4 drops after a cookie banner goes live", "The banner blocks tags without consent mode, or consent mode is wrong", "Set up consent mode and test what fires before and after consent"],
          ["Rows missing or totals not adding up", "Thresholds on demographic or search query data, or sampling in large explorations", "Widen the date range, drop demographic dimensions or query raw data in BigQuery"],
          ["Explorations stop at two months", "Data retention is set to 2 months", "Set it to 14 months; standard reports are unaffected"],
          ["Staff visits and test orders inflate conversions", "No internal traffic filter", "Define internal IPs and test the filter first; active filters delete data permanently"],
        ],
      },
    },
    {
      heading: "How do cookie banners, ad blockers and Safari affect tracking?",
      paragraphs: [
        "Under Singapore's PDPA, consent is not needed for cookies that do not collect personal data, but it is needed where cookies collect personal data to target ads. The PDPC recommends, as good practice, letting visitors set their cookie preferences on your website.",
        "Google's consent mode tells tags what each visitor agreed to. In the basic set-up, tags stay blocked until consent, so nothing is sent for people who decline. In the advanced set-up, tags load straight away and send cookieless pings when consent is denied, which Google can use to model missing conversions once a site sends enough data. A banner that blocks tags without consent mode simply loses that data.",
        "Ad blockers can stop GA4 and ad pixels loading at all. Safari's tracking prevention deletes cookies set by scripts after seven days without a visit, or after 24 hours when the visitor arrived from a link carrying a click ID, and Safari's Private Browsing blocks known tracking parameters in links. Returning Safari buyers can look like new visitors, and their sales lose the link to the original ad.",
        "None of this can be fully fixed, and tracking should never get round a visitor's choice. Set each piece up correctly and know the size of the blind spot.",
      ],
    },
    {
      heading: "Does server-side tagging close the gap?",
      paragraphs: [
        "Partly. Server-side tagging sends data from your website to a tagging server you control, which passes it on to GA4 and the ad platforms. It can make collection more reliable and lets you strip data before it leaves your systems. Its limits:",
      ],
      items: [
        { name: "It costs more", detail: "You pay for cloud hosting, and someone has to maintain and monitor the server." },
        { name: "It still needs consent", detail: "The PDPA applies to how you collect personal data, not which server collects it, so consent choices must reach the server and be respected there." },
        { name: "It can double count", detail: "If browser tags and the server both send the same purchase, each platform must remove the duplicate." },
      ],
    },
    {
      heading: "How do you audit GA4 and ad platform tracking, step by step?",
      paragraphs: ["Work in this order, so each step removes one cause before the next:"],
      items: [
        { name: "1. Match the settings", detail: "Time zone, currency and conversion windows in GA4, Google Ads and Meta, plus the attribution model each report uses." },
        { name: "2. List every conversion", detail: "Each conversion action, whether it is primary, and the event that triggers it. Remove duplicates and old actions." },
        { name: "3. Check each tag fires once", detail: "Use Google Tag Assistant and Meta Pixel Helper on every conversion step, on mobile and desktop." },
        { name: "4. Test consent", detail: "Accept, then decline, the cookie banner and record what fires each time." },
        { name: "5. Follow a real ad click", detail: "Click live Google and Meta ads and check click IDs and UTM tags survive every redirect." },
        { name: "6. Check the cross-domain journey", detail: "Add payment gateways and booking engines to unwanted referrals, and set up cross-domain measurement." },
        { name: "7. Clean the data", detail: "Define and test an internal traffic filter, then activate it. Set data retention to 14 months." },
        { name: "8. Reconcile with the backend", detail: "Compare two weeks of GA4 and platform conversions with orders or CRM records, using Google Ads' \"by conv. time\" columns." },
      ],
    },
    {
      heading: "How much difference between GA4 and ad platforms is normal?",
      paragraphs: [
        "There is no official figure. Neither Google nor Meta publishes an acceptable range, and percentages quoted online are rules of thumb. The right gap depends on your channel mix, your share of Safari users and cookie refusals, your sales cycle, and how much video and display you run, where view-through conversions are common.",
        "Set your own baseline instead. After a clean audit, compare GA4 and each platform with backend sales every week for four to eight weeks and record the ratio. A steady gap is something to understand. A sudden change in the ratio is something to fix.",
        "[CPXi to add: the typical gap we measure between Google Ads, Meta and GA4 conversions and backend sales or CRM records after a tracking audit, as a median and range across a stated number of anonymised Singapore accounts in 2026, with the period and attribution settings used.]",
      ],
    },
    {
      heading: "Which number should you use for which decision?",
      items: [
        { name: "Optimising inside Google Ads or Meta", detail: "The platform's own numbers. Its bidding learns from the conversions it can see, so judge campaigns and ad sets on the same data." },
        { name: "Comparing channels and splitting budget", detail: "GA4, or another single source of truth that applies one attribution model to every channel. Adding up each platform's claims counts shared sales more than once." },
        { name: "Reporting revenue to management", detail: "Backend sales or CRM data, the only source that counts each real order or qualified lead once." },
      ],
      after: [
        "When customer and sales data sit in several systems, bringing them together, for example in a customer data platform, makes this weekly check easier to run.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why does Google Ads show more conversions than GA4?",
      a: "Google Ads counts conversions after its own ads, reports them on the click date and can include modelled conversions. GA4 shares credit across all channels and misses visits where tags are blocked or consent is declined.",
    },
    {
      q: "Why does Meta report more sales than GA4?",
      a: "Meta's default counts conversions within 7 days of a click or 1 day of a view, including people who never clicked. GA4 only sees visits to your site and shares credit by its own rules, so many Meta-influenced sales appear under other channels.",
    },
    {
      q: "Our GA4 keeps breaking. Can we trust our numbers?",
      a: "Yes, once the set-up is audited and monitored. Common causes such as duplicate tags, consent set up wrongly and missing referral exclusions are fixable, and a monthly check against backend sales shows new faults quickly.",
    },
    {
      q: "Which attribution models are still available in GA4?",
      a: "As of December 2026, GA4 offers data-driven, paid and organic last click, and Google paid channels last click. First click, linear, time decay and position-based were removed in November 2023.",
    },
    {
      q: "Does Singapore's PDPA require consent for ad cookies?",
      a: "Consent is required where cookies collect personal data to target ads, but not for cookies that collect no personal data. The PDPC recommends letting visitors set cookie preferences on your website; take legal advice on your own set-up.",
    },
  ],
  relatedServices: ["performance-marketing", "cdp-implementation"],
  sources: [
    {
      name: "Google Analytics Help: Get started with attribution",
      url: "https://support.google.com/analytics/answer/10596866",
    },
    {
      name: "Google Analytics Help: Select attribution settings",
      url: "https://support.google.com/analytics/answer/10597962",
    },
    {
      name: "Google Ads Help: Data discrepancies: factors and troubleshooting",
      url: "https://support.google.com/google-ads/answer/7457111",
    },
    {
      name: "Google Ads Help: Understand conversions by time with new columns",
      url: "https://support.google.com/google-ads/answer/9549009",
    },
    {
      name: "Meta for Developers: Marketing API campaign insights reference (attribution windows and report time)",
      url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign/insights",
    },
    {
      name: "Google Tag Platform: Consent mode overview",
      url: "https://developers.google.com/tag-platform/security/concepts/consent-mode",
    },
    {
      name: "WebKit: Tracking Prevention in WebKit",
      url: "https://webkit.org/tracking-prevention/",
    },
    {
      name: "Personal Data Protection Commission Singapore: Advisory Guidelines on the PDPA for Selected Topics (revised May 2024), paragraphs 7.7–7.14",
      url: "https://pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-selected-topics/advisory-guidelines-on-the-pdpa-for-selected-topics-(revised-may-2024).pdf",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
