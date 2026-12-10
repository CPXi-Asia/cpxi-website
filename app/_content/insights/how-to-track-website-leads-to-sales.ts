import type { Insight } from "../../_lib/insights";

// Drawn from Google Ads help and API docs on offline conversion import,
// enhanced conversions for leads, Data Manager, store visits and call
// reporting; Meta for Developers docs on Conversions API for CRM, offline
// events and business messaging; TikTok and LinkedIn conversion docs; and
// PDPC guidance (Key Concepts, revised 2026; Selected Topics, May 2024; SPH
// Media practical guidance, July 2025; DNC guidelines). All checked December
// 2026. Not legal advice.
const insight: Insight = {
  slug: "how-to-track-website-leads-to-sales",
  title: "Can you track website leads through to showroom visits and sales?",
  metaTitle: "Track Website Leads to Showroom Visits and Sales | CPXi Asia",
  metaDescription:
    "How Singapore brands link ad clicks to enquiries, showroom visits and sales in their CRM, send results back to Google and Meta, and stay within the PDPA.",
  answer:
    "Yes, if your CRM keeps the ad click with each lead and records what happens next. Save click IDs and UTM tags from hidden form fields, log each stage, such as showroom visit and sale, with a date and value, and send those stages back to Google Ads and Meta. The platforms can then report and optimise on sales, not form fills. Google accepts sales up to 90 days after the click; Meta's offline events must be sent within 7 days.",
  keyPoints: [
    "The link between an ad and a sale is the click ID or contact details saved with the lead, so the CRM must store them from the first form or chat.",
    "Google Ads imports offline sales up to 90 days after the click, or 63 days with enhanced conversions for leads.",
    "Meta takes CRM stages for its own lead forms through Conversion Leads, and other offline sales through the Conversions API, which needs events within 7 days.",
    "Google's call reporting does not work in Singapore, because Google forwarding numbers are not available here, so calls need another way to be logged.",
    "Uploading customers' hashed emails or phone numbers counts as using personal data under the PDPA, so tell customers the purpose when you collect it.",
  ],
  sections: [
    {
      heading: "How does tracking a lead through to a sale work?",
      paragraphs: [
        "Ad platforms see the click and the form. They do not see what your sales team does next. Closing the loop means passing that back:",
      ],
      items: [
        { name: "1. Capture", detail: "When someone clicks an ad, the landing page saves the click ID and UTM tags and submits them with the enquiry form in hidden fields." },
        { name: "2. Store", detail: "The CRM keeps those fields with the lead, alongside the email and phone number." },
        { name: "3. Record", detail: "Sales staff move the lead through stages, such as contacted, appointment booked, showroom visit, booking or sale, and each change is saved with its date and value." },
        { name: "4. Send back", detail: "Those stages are uploaded to Google Ads, Meta and other platforms, matched by click ID or hashed contact details." },
        { name: "5. Optimise", detail: "Bidding then aims for people likely to visit or buy, not just to fill in a form." },
      ],
      after: [
        "Without steps 1 and 2, nothing later can be matched. Most broken set-ups fail there, when a redirect, a booking widget or a WhatsApp link drops the click ID before the lead is saved.",
      ],
    },
    {
      heading: "What does your CRM need to store for each lead?",
      items: [
        { name: "Click IDs", detail: "Google's gclid, plus gbraid or wbraid for some iPhone traffic; the Meta lead ID for leads from Facebook and Instagram forms; the WhatsApp click ID for click-to-WhatsApp ads; LinkedIn's click ID for LinkedIn traffic." },
        { name: "UTM tags", detail: "Source, medium and campaign, so every lead has a channel even when no click ID exists." },
        { name: "Contact details", detail: "Email and phone in a consistent format, with the country code, so they can be hashed and matched later." },
        { name: "Stage history", detail: "Each stage with its own timestamp, not only the current status. Meta asks for the full history of stage changes." },
        { name: "Value", detail: "The sale or booking value, or an agreed estimate for each stage." },
      ],
      after: [
        "Google's documentation suggests adding a custom field to your lead record for the click ID, and HubSpot's forms can fill contact properties from URL parameters through hidden fields. Google also provides a script that keeps the click ID for 90 days, so it survives if the visitor browses before enquiring.",
      ],
    },
    {
      heading: "How do you send results back to each platform?",
      table: {
        columns: ["Platform and method", "Matched on", "Time limit", "Note"],
        rows: [
          ["Google Ads offline conversion import", "gclid (or gbraid, wbraid)", "Within 90 days of the click", "Upload through Google Ads Data Manager, scheduled files or the API"],
          ["Google Ads enhanced conversions for leads", "Hashed email or phone from the form, plus gclid", "Within 63 days of the click", "Recovers leads whose click ID was lost"],
          ["Meta Conversion Leads", "Meta lead ID and hashed contact details", "Stage reached within 28 days of the lead", "Only for Meta's own lead forms; needs around 200 leads a month"],
          ["Meta Conversions API offline events", "Hashed email or phone", "Event no more than 7 days old when sent", "For website leads and in-person sales"],
          ["Meta click-to-WhatsApp", "WhatsApp click ID", "Not stated", "Sends lead, qualified lead and purchase from WhatsApp chats"],
          ["TikTok CRM events", "Lead ID or hashed contact details", "Over 50 events in 14 days recommended", "Feeds lead quality optimisation"],
          ["LinkedIn Conversions API", "Hashed email, LinkedIn click ID or form response", "Credited up to 180 days, longer for some types", "Data can take 72 hours to appear"],
        ],
      },
      after: [
        "Google's Data Manager connects directly to Salesforce and HubSpot, and since June 2026 new API integrations for these uploads must use Google's Data Manager API. Meta's older Offline Conversions API was discontinued in May 2025. Both Google and Meta require email addresses and phone numbers to be normalised and hashed with SHA-256 before upload, or Google can hash them for you.",
      ],
    },
    {
      heading: "What about phone calls, WhatsApp chats and walk-ins?",
      paragraphs: [
        "Calls are the hardest gap in Singapore. Google's call reporting relies on Google forwarding numbers, and as of December 2026 Singapore is not on Google's list of countries where they are available. Log calls in the CRM with the caller's number and ask how they found you, or route ad traffic to forms and WhatsApp, which carry a click ID.",
        "Click-to-WhatsApp ads pass a click ID that can be read from the incoming message and sent back to Meta, but only if your WhatsApp Business set-up saves it with the lead.",
        "Google's store visits conversions are available in Singapore, but need location assets linked to Google Business Profile, several locations and enough foot traffic to pass Google's privacy thresholds. A single sales gallery or showroom is unlikely to qualify. For showroom visits, book appointments online and mark them as visited in the CRM, so they can be uploaded like any other stage.",
      ],
    },
    {
      heading: "What does Singapore's PDPA require?",
      paragraphs: [
        "This is a summary of PDPC guidance, not legal advice:",
      ],
      items: [
        { name: "Tell people the purpose", detail: "Notify customers when you collect their details if you will use them for ad measurement and matching. The PDPC says purposes must be ones a reasonable person would consider appropriate." },
        { name: "Hashing is still use", detail: "In guidance to SPH Media in July 2025, the PDPC treated uploading hashed email lists for matching as use of personal data, and its guidelines treat a hash generated from an email address as an identifier." },
        { name: "Matching is not marketing", detail: "The business improvement exception may cover matching and analysis, but not sending direct marketing, which still needs consent." },
        { name: "Do Not Call rules", detail: "Calling a lead back only to answer their own enquiry is generally allowed. Marketing calls need a check of the Do Not Call Registry within 21 days, or clear, recorded consent." },
      ],
    },
    {
      heading: "What results should you expect?",
      paragraphs: [
        "Better reporting comes first. Once sales reach the platforms, you can see which campaigns produce visits and sales, not only cheap leads. Bidding improves more slowly, as the platform needs enough sales or late-stage events to learn from. Google reports a median 10% increase in measured conversions for advertisers adding first-party data to click IDs, a figure from its own data.",
        "[CPXi to add: the anonymised result from a Singapore property or automotive client after CRM stages were sent back to Google Ads or Meta: the stage optimised for, the weeks before and after, and the change in cost per qualified lead or cost per showroom visit.]",
      ],
    },
  ],
  faqs: [
    {
      q: "Can Google Ads track sales that happen in a showroom?",
      a: "Yes, through offline conversion import. Save the gclid with each lead in your CRM, record the showroom visit or sale, and upload it to Google Ads within 90 days of the click.",
    },
    {
      q: "What is enhanced conversions for leads?",
      a: "An upgraded form of Google's offline conversion import. The Google tag captures hashed contact details from your form, so later sales can be matched even when the click ID was lost. Uploads must be within 63 days of the click.",
    },
    {
      q: "Does Meta's Conversion Leads work for website forms?",
      a: "No. Meta says Conversion Leads is for leads from its own Facebook and Instagram lead forms. For website leads and in-person sales, send events through the Conversions API within 7 days.",
    },
    {
      q: "Can we track phone calls from Google Ads in Singapore?",
      a: "Not with Google's own call reporting, which needs Google forwarding numbers that are not available in Singapore as of December 2026. Log calls in your CRM with the caller's number and source instead.",
    },
    {
      q: "Is uploading customer data to Google and Meta allowed under the PDPA?",
      a: "It can be, if customers were told the purpose and the data is hashed and handled securely. The PDPC treats uploading hashed lists as use of personal data, so take legal advice on your own notices.",
    },
  ],
  relatedServices: ["performance-marketing", "cdp-implementation"],
  relatedCaseStudies: ["volvo-ex30-xc60-lead-generation", "uol-parktown-residence"],
  sources: [
    {
      name: "Google Ads Help: About offline conversion imports",
      url: "https://support.google.com/google-ads/answer/7012522",
    },
    {
      name: "Google Ads Help: Best practices for offline conversion imports",
      url: "https://support.google.com/google-ads/answer/15081888",
    },
    {
      name: "Google Ads Help: About enhanced conversions",
      url: "https://support.google.com/google-ads/answer/15713840",
    },
    {
      name: "Google Ads Help: Import conversions with Google Ads Data Manager",
      url: "https://support.google.com/google-ads/answer/7014069",
    },
    {
      name: "Google Ads API: Upload click conversions",
      url: "https://developers.google.com/google-ads/api/docs/conversions/upload-clicks",
    },
    {
      name: "Google Ads Help: Prepare and hash user-provided data",
      url: "https://support.google.com/google-ads/answer/9888145",
    },
    {
      name: "Google Ads Help: About store visit conversions",
      url: "https://support.google.com/google-ads/answer/6100636",
    },
    {
      name: "Google Ads Help: Countries where Google forwarding numbers are available",
      url: "https://support.google.com/google-ads/answer/2382961",
    },
    {
      name: "Meta for Developers: Conversion Leads integration",
      url: "https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration",
    },
    {
      name: "Meta for Developers: Offline events with the Conversions API",
      url: "https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events",
    },
    {
      name: "Meta for Developers: Conversions API for business messaging",
      url: "https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging",
    },
    {
      name: "TikTok Ads Help: About lead quality optimisation",
      url: "https://ads.tiktok.com/help/article/about-lead-quality-optimization",
    },
    {
      name: "LinkedIn Marketing API: Conversions API FAQ",
      url: "https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq",
    },
    {
      name: "HubSpot: Pass contact property values with hidden form fields",
      url: "https://knowledge.hubspot.com/forms/pass-contact-property-values-with-hidden-form-fields",
    },
    {
      name: "PDPC: Advisory Guidelines on Key Concepts in the PDPA",
      url: "https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-key-concepts/advisory-guidelines-on-key-concepts-in-the-pdpa-17-may-2022.pdf",
    },
    {
      name: "PDPC: Practical guidance provided to SPH Media (July 2025)",
      url: "https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/practical-guidance-provided-by-pdpc/practical-guidance_sph-media_july2025.pdf",
    },
    {
      name: "PDPC: Advisory Guidelines on the PDPA for Selected Topics (revised May 2024)",
      url: "https://pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-selected-topics/advisory-guidelines-on-the-pdpa-for-selected-topics-(revised-may-2024).pdf",
    },
    {
      name: "PDPC: Advisory Guidelines on the Do Not Call Provisions",
      url: "https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Advisory-Guidelines/Advisory-Guidelines-on-the-DNC-Provisions-1-Feb-2021.pdf",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
