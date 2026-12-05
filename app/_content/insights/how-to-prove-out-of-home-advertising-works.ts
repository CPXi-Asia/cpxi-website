import type { Insight } from "../../_lib/insights";

// Drawn from the MRC Out-of-Home Measurement Standards (Dec 2025), the IAB
// DOOH Measurement Guide (Jul 2025), Geopath's published methodology, PDPC
// advisory guidelines, YouGov's 2026 Singapore OOH study and Google's
// Meridian docs. CPXi facts are limited to what the programmatic DOOH service
// page states. No client results are used.
const insight: Insight = {
  slug: "how-to-prove-out-of-home-advertising-works",
  title: "How do you prove out-of-home advertising works?",
  metaTitle: "How to Prove Out-of-Home Advertising Works | CPXi Asia",
  metaDescription:
    "How to measure out-of-home and DOOH advertising in Singapore: audience estimates, brand lift, search uplift, geo tests, footfall, QR codes and modelling.",
  answer:
    "You prove out-of-home advertising works by deciding before launch what it should change, then comparing people or areas that saw it with similar ones that did not. Proof of play and audience estimates show the ads ran and who could have seen them. Brand lift surveys, search and site-traffic uplift, matched-market tests, footfall studies, QR codes and, for large budgets, marketing-mix modelling show what changed. No single method proves everything.",
  keyPoints: [
    "Out-of-home advertising has no click, so its effect has to be inferred by comparing exposed and unexposed people, areas or periods.",
    "Proof of play and audience estimates show that your ads ran and who could have seen them, not that they changed behaviour.",
    "A matched-market test planned before launch, with one KPI and a baseline, is the most practical way for most brands to show the extra results OOH produced.",
    "Under Singapore's PDPA, location and footfall data should be used only in aggregate, because a detailed location history can identify a person.",
    "No method can tie an individual sale to a single screen, so OOH results are estimates with a margin of error.",
  ],
  sections: [
    {
      heading: "Why is out-of-home advertising hard to measure?",
      paragraphs: [
        "Online ads leave a trail: an impression, a click, a visit, a sale. A billboard, bus-shelter panel or condo lift screen leaves none. Nobody clicks it, and people act on it later through other channels. A shopper may pass your screen at an MRT station, search for your brand that evening and buy in store a week later.",
        "So out-of-home (OOH) results are inferred, not observed. You estimate how many people could have seen the ad, then look for a change in something measurable, such as searches, enquiries, showroom visits or sales, and compare it with what would have happened without the campaign. The quality of that comparison separates evidence from coincidence.",
      ],
    },
    {
      heading: "Which methods measure out-of-home advertising, and what does each prove?",
      paragraphs: [
        "Most campaigns need one delivery measure and one or two outcome measures.",
      ],
      table: {
        columns: ["Method", "What it proves", "Cost or effort", "When to use it", "Main drawback"],
        rows: [
          ["Proof of play and audience estimates", "The ads ran as booked, and roughly how many people could have seen them", "Low; comes with the booking", "Every campaign", "Shows delivery, not effect. Audiences are modelled, not counted."],
          ["Brand lift survey", "Change in awareness or consideration among likely exposed versus unexposed people", "Medium; needs a survey panel", "Launches and awareness goals", "Measures what people say, not what they do."],
          ["Search and direct-traffic uplift", "A rise in brand searches and direct site visits during the campaign", "Low; uses data you already have", "Brands with steady online demand", "Other media, PR and seasonality can cause the same rise."],
          ["Matched-market or geo holdout test", "The extra change in a KPI where OOH ran versus similar areas without it", "Medium to high; planned before launch", "When you need proof of incremental effect", "People travel, so control areas are never fully unexposed."],
          ["Location and footfall attribution", "Change in outlet visits by devices seen near your screens versus a comparable group", "Medium; through a data vendor", "Retail, showrooms and property launches", "A sample of app users only, aggregated under the PDPA, and a visit is not a sale."],
          ["QR codes and promo codes", "Direct responses to the ad", "Low", "Offers and clear calls to action", "Undercounts, because most people don't act on the spot."],
          ["Marketing-mix modelling", "OOH's contribution to sales alongside other media", "High; needs years of weekly data", "Large, always-on, multi-channel budgets", "Small channels get wide, uncertain estimates."],
        ],
      },
    },
    {
      heading: "How are out-of-home audiences and impressions estimated?",
      paragraphs: [
        "Nobody counts the eyes on a screen; providers model them. The Media Rating Council's Out-of-Home Measurement Standards, finalised in December 2025 with input from bodies including the OAAA and Geopath, set out a ladder: gross impressions, opportunity-to-see (OTS) impressions, likelihood-to-see (LTS) impressions and audience. Geopath's published methodology bases likelihood-to-see on eye-tracking research, the display's size and position in the viewer's field of view, and how long it stays in view.",
        "For digital screens, the IAB's DOOH Measurement Guide (July 2025) describes an impression multiplier: each ad play is multiplied by the estimated number of people in the screen's viewing zone, based on data such as foot traffic and dwell time.",
        "In Singapore, figures come from each media owner's own or commissioned research. In 2023 an industry group led by the Association of Advertising and Marketing Singapore (AAMS) and Moving Walls published an open-source framework built on impression multipliers, as a baseline rather than an agreed currency.",
        "Shared-rotation screens show your ad for part of each loop, and the MRC standards count ad impressions only while ad content is on screen. In YouGov's 2026 study of Singapore consumers, 45% said OOH ads catch their eye at least once a day. That is self-reported noticing of OOH in general, not proof that a particular screen was seen.",
      ],
    },
    {
      heading: "How do you design an out-of-home test before the campaign starts?",
      items: [
        { name: "Pick one KPI", detail: "The single number the campaign should move, such as brand searches, enquiries, showroom visits or sales in named stores." },
        { name: "Set a baseline", detail: "Several weeks of that KPI before launch, plus the same period last year if you have it, so you know its normal ups and downs." },
        { name: "Choose test and control areas", detail: "Match areas on catchment, store count, demographics and past sales. Run OOH only in the test areas and keep other media equal. In Singapore, use distinct catchments such as separate town centres." },
        { name: "Buy enough weight", detail: "Too few screens can show no effect simply because too few people saw the ad often enough. Plan reach and frequency in the test area first." },
        { name: "Fix the duration and agree it", detail: "Cover normal weekly cycles, keep measuring for a few weeks after the flight, and write down what counts as success before launch." },
      ],
      after: [
        "[CPXi to add: one anonymised example from a CPXi DOOH campaign showing the test set-up and result: the KPI (for example brand searches, site visits or store visits), the baseline period, the number of screens in test areas, how control areas were chosen, and the uplift in test versus control areas over the same weeks. Client unnamed; figures approved for publication.]",
      ],
    },
    {
      heading: "Can you track OOH leads from your website through to showroom visits or sales?",
      paragraphs: [
        "Partly. You can track people who respond directly, and estimate the wider effect by comparison.",
      ],
      items: [
        { name: "Give OOH its own way in", detail: "A short URL or QR code leading to a tagged landing page, so analytics separates OOH responses from other traffic." },
        { name: "Carry the source into your CRM", detail: "Pass the campaign source from the enquiry form into your CRM and ask how enquirers heard about you, so sales teams can follow leads to appointments and sales." },
        { name: "Measure showroom visits in aggregate", detail: "Footfall studies compare visit rates among devices seen near your screens with an unexposed group, giving an uplift figure, not a visitor list." },
      ],
      after: [
        "Most people who see OOH and later buy never scan a code or mention it, so tracked responses are the minimum effect, not the full one.",
      ],
    },
    {
      heading: "What are the privacy limits on location and footfall data in Singapore?",
      paragraphs: [
        "Footfall attribution matches devices seen near your screens with devices later seen at your outlets, usually using data from apps whose users allow location sharing.",
        "Under Singapore's Personal Data Protection Act (PDPA), data is personal data if a person can be identified from it alone or with other information the organisation has or is likely to have access to. The PDPC's 2014 guidelines for the telecommunication sector note that a device identifier tagged with enough data points, such as a location profile, to identify someone becomes personal data together with that data.",
        "Organisations need consent to collect, use or disclose personal data, and the PDPA makes knowing or reckless unauthorised re-identification of anonymised data an offence. Use vendors who can explain where their location data comes from and how consent was obtained, take results in aggregate only, and don't match device-level data to your customer records without a clear consent basis.",
      ],
    },
    {
      heading: "What should you ask a media owner or agency for?",
      items: [
        { name: "Proof of play", detail: "Logs of every play by screen, date and time, or dated photos for static sites. The MRC standards call for strong, validated evidence of proof of play." },
        { name: "Impression methodology", detail: "Whether figures are gross, OTS or LTS, what data they rest on, when they were updated and whether they have been independently audited." },
        { name: "Share of loop", detail: "Loop length, slot length and plays per hour per screen." },
        { name: "Reach and frequency", detail: "Estimated unique reach and average frequency in your target audience, plus a screen list to map test and control areas." },
      ],
      after: [
        "Our own DOOH reporting covers proof of display, the share of the target audience reached and the lift in brand searches and site visits during the campaign.",
      ],
    },
    {
      heading: "What can't out-of-home measurement tell you?",
      paragraphs: [
        "It can't show that a specific person bought because of a specific screen. Audience figures are modelled, location data covers only some devices, surveys rely on memory, and control areas in a compact city are never fully unexposed.",
        "It also struggles to separate OOH from everything else running at the same time. Without a planned test, that needs a model with a long history: Google's documentation for its open-source Meridian marketing-mix model warns that two years of weekly national data can be too few to estimate a model reliably.",
        "Read results as a range, judge them against the pre-launch baseline, and look for the same direction across two methods. A consistent signal from a geo test and search uplift is stronger evidence than a big number from one method.",
      ],
    },
  ],
  faqs: [
    {
      q: "How do you measure the ROI of a billboard or DOOH campaign?",
      a: "Set a baseline and one KPI before launch, run the campaign in some areas but not comparable others, and compare the change in sales, enquiries or visits against the media cost. Without a control area, OOH ROI figures are largely guesswork.",
    },
    {
      q: "Are DOOH screens with shared rotation actually seen?",
      a: "They can be, but your ad appears only for its slot in each loop. Ask for loop length, plays per hour and likelihood-to-see impressions counted only while your ad is on screen.",
    },
    {
      q: "How many screens do I need before people notice my ad?",
      a: "There is no fixed number. It depends on how many of your target audience pass the screens and how often, so ask for estimated reach and frequency and buy enough weight in a test area to give the campaign a fair chance.",
    },
    {
      q: "Is footfall attribution allowed under Singapore's PDPA?",
      a: "It can be run in line with the PDPA if location data was collected with proper consent and results reach you only in aggregate. Avoid matching device-level data to your customer records without a clear consent basis.",
    },
    {
      q: "Can QR codes measure out-of-home performance?",
      a: "They measure direct responses, which suits offers. They undercount the total effect, because most people influenced by OOH act later without scanning anything.",
    },
  ],
  relatedServices: ["programmatic-dooh-advertising", "performance-marketing"],
  sources: [
    {
      name: "Media Rating Council: Out-of-Home Measurement Standards, Phase 1 & 2 combined (December 2025)",
      url: "https://www.mediaratingcouncil.org/sites/default/files/Standards/MRC%20OOH%20Standards%20Combined_FINAL.pdf",
    },
    {
      name: "IAB: Digital Out-of-Home (DOOH) Measurement Guide (July 2025)",
      url: "https://www.iab.com/wp-content/uploads/2025/07/IAB_DOOH_Measurement_Guide_July_2025.pdf",
    },
    {
      name: "Geopath: Likelihood-to-See Impressions (LTS) methodology",
      url: "https://geopath.atlassian.net/wiki/spaces/GEOP/pages/2323448170/Geopath+Likelihood-to-See+Impressions+LTS",
    },
    {
      name: "Personal Data Protection Commission Singapore: Advisory Guidelines on Key Concepts in the PDPA",
      url: "https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-key-concepts/advisory-guidelines-on-key-concepts-in-the-pdpa-17-may-2022.pdf",
    },
    {
      name: "Personal Data Protection Commission Singapore: Advisory Guidelines for the Telecommunication Sector (2014)",
      url: "https://pdpc.gov.sg/-/media/files/pdpc/pdf-files/sector-specific-advisory/finalised-advisory-guidelines-on-application-of-pdpa-to-telecom-sector.pdf",
    },
    {
      name: "Google Meridian: Amount of data needed",
      url: "https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed",
    },
    {
      name: "YouGov: OOH effectiveness in 2026, how effective is out-of-home advertising in Singapore? (August 2026)",
      url: "https://yougov.com/articles/55411-ooh-effectiveness-in-2026-how-effective-is-out-of-home-advertising-in-singapore",
    },
    {
      name: "Marketech APAC: AAMS and Moving Walls' OMIG releases open-source OOH audience measurement framework (June 2023)",
      url: "https://marketech-apac.com/regional-ad-leaders-partner-with-aams-moving-walls-to-unveil-open-source-ooh-audience-measurement-framework/",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
