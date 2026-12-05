import type { Insight } from "../../_lib/insights";

// Drawn from Google Ads and Display & Video 360 help pages, Google's Ads Data
// Hub documentation, The Trade Desk's 2024 annual report (10-K) and the
// ISBA/PwC programmatic supply chain studies. What CPXi buys and offers comes
// from the programmatic & DOOH and performance marketing service pages.
const insight: Insight = {
  slug: "programmatic-vs-google-display-network",
  title: "Programmatic display vs Google Display Network: what's the difference?",
  metaTitle: "Programmatic Display vs Google Display Network | CPXi Asia",
  metaDescription:
    "How programmatic display differs from the Google Display Network: inventory, data, brand safety, fees and minimums, and when Google Display alone is enough.",
  answer:
    "The Google Display Network (GDN) is Google's network of websites, apps, YouTube and Gmail, bought self-serve in Google Ads with no minimum spend. Programmatic display is bought through a demand-side platform (DSP) such as Google Display & Video 360 or The Trade Desk, which bids across many ad exchanges, including Google's, and adds private deals, connected TV, audio, digital out-of-home, third-party data and independent verification. It costs more, so GDN alone is often enough for smaller, performance-led budgets.",
  keyPoints: [
    "The Google Display Network is one network bought in Google Ads; programmatic buys many exchanges at once through a demand-side platform.",
    "A DSP such as Display & Video 360 can buy inventory sold through Google Ad Manager and dozens of other exchanges, so programmatic is a wider buy, not a different one.",
    "Programmatic adds channels and controls GDN does not offer: private deals with named publishers, connected TV, audio, digital out-of-home screens and pre-bid verification.",
    "Google Ads has no minimum spend; programmatic adds platform, data and verification fees, so it rarely pays for small or purely conversion-led budgets.",
  ],
  sections: [
    {
      heading: "What is the difference between programmatic display and the Google Display Network?",
      paragraphs: [
        "The Google Display Network is the inventory you reach with a Display campaign in Google Ads: websites, apps and Google-owned properties such as YouTube and Gmail. Google sells it, runs the auction and reports on it.",
        "Programmatic display is a way of buying, not a single network. A demand-side platform (DSP), such as Google Display & Video 360 (DV360), The Trade Desk or Yahoo DSP, bids across many ad exchanges from one campaign, including private deals with publishers and channels beyond the web page.",
      ],
      table: {
        columns: ["", "Google Display Network", "Programmatic (through a DSP)"],
        rows: [
          ["How you buy", "Display campaigns in Google Ads, self-serve", "A DSP such as DV360, The Trade Desk or Yahoo DSP, usually run by an agency or in-house trading team"],
          ["Inventory", "Google's network of websites and apps, plus YouTube and Gmail", "Many ad exchanges at once, including Google Ad Manager, plus private deals with publishers"],
          ["Channels", "Display and native on websites and apps", "Display, native, video, connected TV, audio and digital out-of-home screens"],
          ["Audiences", "Google's audience segments and your own data, with optimised targeting on by default", "Your own data, third-party data segments, publisher data and clean-room analysis"],
          ["Brand safety", "Google's content exclusions and placement exclusion lists", "Inclusion lists, private deals and pre-bid verification from IAS, DoubleVerify or Scope3"],
          ["Fees", "You pay for media; no minimum spending commitment", "Media plus a DSP platform fee, and data and verification fees where used"],
          ["Effort to run", "Low; one experienced in-house marketer can run it", "Higher; needs specialist set-up, trading and reporting"],
          ["Main drawback", "Less say over where ads appear, and no route to premium deals, connected TV, audio or screens", "Extra fees, minimums and set-up that a small budget cannot recover"],
        ],
      },
    },
    {
      heading: "What inventory can programmatic reach that the Google Display Network cannot?",
      paragraphs: [
        "The Google Display Network is already very large: Google says Display campaigns can reach people across 35 million websites and apps, plus YouTube and Gmail. For many campaigns, reach is not the problem.",
        "The difference is where else a DSP can go. DV360's list of supported exchanges includes Google Ad Manager, Google's platform for publishers, alongside dozens of others such as Index Exchange, Magnite, PubMatic and OpenX, plus streaming, audio and digital-screen exchanges. That lets a programmatic plan add:",
      ],
      items: [
        { name: "Premium publishers through private deals", detail: "Private marketplace (PMP) deals let you buy named news, lifestyle and business publishers at a negotiated floor price, ahead of the open auction." },
        { name: "Programmatic guaranteed", detail: "A fixed volume of impressions at a fixed price, agreed with a publisher in advance and bought and reported in the DSP." },
        { name: "Connected TV", detail: "Ads in streaming and smart-TV apps. Supply varies by market, so check which publishers are live in Singapore before planning around it." },
        { name: "Audio", detail: "Music streaming, podcasts and digital radio." },
        { name: "Digital out-of-home", detail: "Airport, mall, transit and condo screens, bought by audience, location and time of day, and measured alongside online media." },
      ],
    },
    {
      heading: "How do audience data and targeting differ?",
      paragraphs: [
        "Display campaigns in Google Ads use Google's audience segments, content signals and your own data, such as website visitors and customer lists. Optimised targeting is on by default, so Google can show ads to people outside the segments you chose if it predicts they will convert. That works when the account has plenty of conversion data. The cost is control over who sees the ad.",
        "A DSP can also use data from outside Google: third-party segments from data providers, charged per impression on top of media, and publisher audience data passed through private deals.",
        "Brands with substantial customer data can also analyse it against ad data in a privacy-safe environment, often called a clean room. Google's Ads Data Hub, which Google describes as a privacy-centric data warehouse, joins an advertiser's first-party data in BigQuery with event-level Display & Video 360 and Campaign Manager 360 data, and returns only results aggregated over groups of users. Customer data should be hashed before it is shared with any ad platform.",
        "The drawback: third-party data adds cost and its quality varies by provider, so test a segment against your own audiences before scaling it.",
      ],
    },
    {
      heading: "Which gives you more transparency and brand-safety control?",
      paragraphs: [
        "Google Ads offers content exclusions for sensitive categories and placement exclusions for specific websites, apps, YouTube channels and videos. A shared exclusion list can hold up to 65,000 placements. Google says these controls are best effort: it can't guarantee that excluding a category removes 100 percent of related pages.",
        "Programmatic lets you work the other way round. Inclusion lists limit buying to sites you have approved, and private deals buy only named publishers. In DV360 you can also apply pre-bid filters from Integral Ad Science (IAS), DoubleVerify or Scope3, so unsuitable impressions are not bought at all. These filters cost extra, as listed on the platform's third-party rate card.",
        "The trade-off is more companies between your budget and the publisher. A 2020 UK study by PwC for ISBA, the British advertisers' association, found that about half of advertiser spend reached publishers and 15% could not be attributed at all. A January 2023 follow-up, measured on a narrower basis that excluded agency and verification fees, found publishers received 65% and the unattributable share had fallen to 3%, and below 1% for private marketplace deals.",
        "Neither study covered Singapore, but the lesson applies: ask for log-level reporting and a list of where your ads ran, and use deals where you can.",
      ],
    },
    {
      heading: "How do costs and minimum budgets compare?",
      paragraphs: [
        "Google Ads has no minimum spending commitment. You set the budget and pay for media, plus a management fee if an agency runs it.",
        "Programmatic adds layers. A DSP charges a platform fee: The Trade Desk's annual report for 2024 describes its fee as generally a percentage of clients' total spend on the platform. Third-party data and verification are charged on top, and private deals carry floor prices that are often above open-auction rates.",
        "DSPs mostly sell to agencies, advertisers and trading teams, and agencies running programmatic as a managed service usually set a minimum budget or contract length. Ask for the minimum, and for each fee as a separate line, before comparing proposals.",
        "A higher cost per thousand impressions does not by itself mean worse value. Compare the two on the outcome you are paying for: viewable impressions, completed video views, store visits or sales.",
        "[CPXi to add: an anonymised side-by-side from one Singapore campaign that ran Google Display and DV360 in the same period with the same creative, showing for each the CPM, viewable CPM, viewability rate, share of impressions on approved premium sites and cost per outcome, with the category, campaign length and the outcome measured.]",
      ],
    },
    {
      heading: "When is the Google Display Network alone enough?",
      items: [
        { name: "Your budget is small or short-term", detail: "If platform fees and minimums would take a meaningful share of the budget, the money works harder inside Google Ads." },
        { name: "The goal is conversions and you already run Google Ads", detail: "Remarketing and conversion-led Display campaigns sit next to Search and Performance Max, share the same conversion tracking and learn from the same data." },
        { name: "Standard banners are enough", detail: "You don't need connected TV, audio, digital screens or high-impact formats from specific publishers." },
        { name: "Your brand-safety needs are standard", detail: "Content and placement exclusions cover your risks, and no one requires independent verification." },
      ],
      after: [
        "In these cases programmatic is not worth it: you would pay for reach and controls you won't use. GDN's own weak spot remains, less say over where ads appear, so review the placement report and exclusion lists monthly.",
      ],
    },
    {
      heading: "When is programmatic worth adding?",
      items: [
        { name: "Brand-building at scale", detail: "Launches and always-on brand campaigns, common in FMCG, that need one frequency plan across web, video, streaming and screens." },
        { name: "You need specific environments", detail: "Named premium publishers, guaranteed volumes around a launch, or private deals for a sensitive category." },
        { name: "Channels beyond the web page", detail: "Connected TV, audio and digital out-of-home, planned and measured with online media." },
        { name: "Strict brand-safety or compliance needs", detail: "Financial services and other reputation-sensitive brands that want inclusion lists and pre-bid verification on every impression." },
        { name: "Data you want to use beyond Google", detail: "First-party audiences, publisher data or clean-room analysis across more than one platform." },
      ],
      after: [
        "Many brands run both: Google Display for remarketing and conversions, and a DSP for reach, premium environments and channels Google Ads doesn't buy. Set frequency caps in each and report them together, so the same people are not reached twice.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is Display & Video 360 the same as the Google Display Network?",
      a: "No. The Google Display Network is what you buy through Display campaigns in Google Ads. Display & Video 360 is Google's demand-side platform, which buys across many exchanges, including Google Ad Manager, plus private deals, connected TV, audio and digital out-of-home.",
    },
    {
      q: "Is programmatic more expensive than Google Display?",
      a: "Usually, per impression: a DSP adds a platform fee, and data, verification and private deals cost extra. Judge value on the outcome you measure, such as viewable reach or sales, not the CPM alone.",
    },
    {
      q: "Is there a minimum spend for programmatic advertising?",
      a: "Google Ads has no minimum spending commitment. DSPs are mostly used by agencies and trading teams, and agencies that run programmatic as a managed service usually set a minimum budget, so ask for it before comparing proposals.",
    },
    {
      q: "Can we run Google Display and programmatic at the same time?",
      a: "Yes, and many brands do: Google Display for remarketing and conversions, programmatic for reach, premium publishers and other channels. Set frequency caps in each so the same people are not over-served.",
    },
    {
      q: "Is programmatic advertising brand-safe?",
      a: "It can be, if it is set up with inclusion lists, private deals with named publishers and pre-bid verification from vendors such as IAS or DoubleVerify. Bought on the open exchange with no controls, it carries the same risks as any network.",
    },
    {
      q: "Which programmatic platforms are used in Singapore?",
      a: "Common demand-side platforms include Google Display & Video 360, The Trade Desk and Yahoo DSP. We buy through several, including DV360 and Yahoo DSP, and choose per campaign based on the inventory, data and channels it needs.",
    },
  ],
  relatedServices: ["performance-marketing", "programmatic-dooh-advertising"],
  relatedCaseStudies: ["fmcg-retailer-ecommerce-growth", "property-developer-overseas-leads"],
  sources: [
    {
      name: "Google Ads Help: About Display ads and the Google Display Network",
      url: "https://support.google.com/google-ads/answer/2404190?hl=en",
    },
    {
      name: "Google Ads Help: Google Ads definition (budgets and minimum spend)",
      url: "https://support.google.com/google-ads/answer/6319?hl=en",
    },
    {
      name: "Google Ads Help: Exclude specific webpages and videos",
      url: "https://support.google.com/google-ads/answer/2454012?hl=en",
    },
    {
      name: "Display & Video 360 Help: Supported exchanges",
      url: "https://support.google.com/displayvideo/table/7181360?hl=en",
    },
    {
      name: "Display & Video 360 API: Third-party verification",
      url: "https://developers.google.com/display-video/api/structured-data-file/third-party-verification?hl=en",
    },
    {
      name: "Google Ads Data Hub for Marketers",
      url: "https://developers.google.com/ads-data-hub/marketers",
    },
    {
      name: "The Trade Desk, Inc.: Annual report (Form 10-K) for 2024",
      url: "https://www.sec.gov/Archives/edgar/data/1671933/000167193325000029/ttd-20241231.htm",
    },
    {
      name: "ISBA, AOP and PwC: Programmatic supply chain transparency study II summary (January 2023)",
      url: "https://www.isba.org.uk/system/files/media/documents/2023-01/ISBA%20%20PwC%20programmatic%20supply%20chain%20study%20II%20(summary)-%2018%20January%202023.pdf",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
