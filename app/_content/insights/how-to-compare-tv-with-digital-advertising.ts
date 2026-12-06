import type { Insight } from "../../_lib/insights";

// Drawn from NIQ (GfK) pages on SG-TAM, Google Meridian and GeoX docs, Meta's
// Robyn and GeoLift guidance, Google Ads Brand Lift and Search Lift help, the
// published TV-to-search research (Zigmond and Stipp 2010; Du, Xu and Wilbur
// 2019), the IPA's Binet and Field work, Thinkbox's Profit Ability 2 and
// IMDA/MOH rules (all checked December 2026).
const insight: Insight = {
  slug: "how-to-compare-tv-with-digital-advertising",
  title: "How do you compare TV with digital advertising when only digital can be tracked?",
  metaTitle: "How to Compare TV With Digital Advertising | CPXi Asia",
  metaDescription:
    "TV doesn't leave clicks, so last-click reports undercount it. Five ways Singapore brands can compare TV and digital on the same outcomes, with what each needs.",
  answer:
    "Don't compare clicks. Compare both on the same business outcome, such as sales, enquiries or branded searches, and measure what changes when TV is on versus off. In Singapore, which is too small for standard geographic tests, the practical tools are minute-by-minute response to TV spots, planned on-off bursts, brand lift surveys and, with two to three years of weekly data, marketing mix modelling. Then allow for TV's longer-term effects.",
  keyPoints: [
    "Last-click reports credit digital ads for demand that TV may have created, so they undercount TV.",
    "Branded search and site visits rise within minutes of a TV spot, which gives a short-term read if you log exact airing times.",
    "Standard geo experiments need at least 10 to 20 regions, so in Singapore use planned on-off periods instead.",
    "Marketing mix modelling needs two to three years of weekly data and works best when checked against experiments.",
    "Industry studies find much of TV's effect arrives months later, so a short-term read alone will undervalue it.",
  ],
  sections: [
    {
      heading: "Why can't you compare TV and digital in the same report?",
      paragraphs: [
        "Digital platforms count clicks and conversions they can see. TV leaves no click. Someone who sees your TV ad, then searches your brand and clicks a search ad, appears in your reports as a search conversion. Last-click reporting therefore gives digital credit for some demand that TV created.",
        "TV has its own currency, but it measures audiences, not outcomes. In Singapore that is SG-TAM, run by GfK, now part of NIQ, with IMDA. It measures live and time-shifted viewing on up to 200 channels, plus leading streaming apps on smart TVs and digital devices, using a panel of 1,200 metered households and about 2,000 people with software meters. Since the SG-TAM 2.0 upgrade in October 2024, it also reports unique reach across TV and streaming platforms. That tells you how many people you reached, not how many bought.",
        "To compare the two, put both on the same outcome and the same timeline.",
      ],
    },
    {
      heading: "What can you measure in the minutes after a TV spot?",
      paragraphs: [
        "Searches and site visits jump soon after an ad airs. Google researchers proposed using changes in search queries after TV ads as a measure back in 2010. A 2019 study in the Journal of Marketing matched minute-by-minute brand searches to individual TV spots for three US pickup truck brands over 11 months and found that search returned to its pre-ad level within five minutes or less.",
        "To use this, you need the exact time each spot aired, from your broadcaster or media agency, and minute-level data on site visits, branded searches, app installs or calls. Compare each window after a spot with the same minutes on days without one.",
        "Its limit is that it captures only people who respond at once. It suits offers people act on straight away, and it misses the slower effect on brand choice. Google Trends can show branded search over days and weeks, but it uses a sample of searches and shows low-volume terms as zero.",
      ],
    },
    {
      heading: "Can you run a TV test in Singapore?",
      paragraphs: [
        "Not the standard way. Geo experiments run ads in some regions and hold back others. Google's GeoX tool needs at least 10 regions and recommends 50 to 100 or more. Meta's GeoLift guidance asks for at least 20 regions with daily data. Singapore is one market with one set of channels, so it cannot be split that way.",
        "What works instead:",
      ],
      items: [
        { name: "Planned on-off periods", detail: "Run TV in bursts with gaps of several weeks, keep digital steady, and compare sales, enquiries and branded search between the two. Avoid gaps that line up with holidays or promotions." },
        { name: "Brand lift surveys", detail: "Google's Brand Lift survey compares people who saw YouTube or connected-TV ads with similar people who did not, on ad recall, awareness and consideration. Its Search Lift study measures the change in branded searches on Google and YouTube. Both have minimum budgets set by country." },
        { name: "Regional comparisons", detail: "In a Southeast Asia campaign, markets without TV can act as a rough comparison, but markets differ too much for a precise answer." },
      ],
    },
    {
      heading: "Is marketing mix modelling worth it for a Singapore brand?",
      paragraphs: [
        "Marketing mix modelling (MMM) uses statistics to estimate how much each channel contributed to sales, after allowing for seasonality, pricing and promotions. It is the main way to put TV and digital on one scale. Google's open-source Meridian and Meta's Robyn are free to use.",
        "The catch is data. Meridian's guidance is at least two years of weekly data for regional models and three for national ones, and Google warns that two years of national data alone is too little to estimate a model with many channels reliably. Robyn asks for at least two years of weekly data and recommends TV ratings (GRPs or TARPs) rather than spend as the TV input. In Singapore those ratings come from SG-TAM through your media agency.",
        "MMM shows patterns, not proof. Keep the number of channels small, include promotions and price changes, and check the model against your on-off tests.",
        "[CPXi to add: an anonymised Singapore example where a TV or connected-TV burst was read through branded search, site visits and sales: category, weeks on and off, and the uplift against baseline.]",
      ],
    },
    {
      heading: "Which method should you use?",
      table: {
        columns: ["Method", "What it shows", "What you need", "Main drawback"],
        rows: [
          ["Spot response", "Immediate search, visit and enquiry spikes per spot", "Exact airing times and minute-level site data", "Misses slower brand effects"],
          ["Branded search trend", "Whether interest in the brand rises during TV bursts", "Google Ads or Google Trends data over months", "Many other things move search too"],
          ["On-off periods", "Change in sales or enquiries with and without TV", "Planned flighting and steady digital spend", "Takes months and gives up some reach"],
          ["Brand lift survey", "Change in recall, awareness and consideration", "Video or connected-TV ads on a platform that offers it", "Measures attitudes, not sales"],
          ["Marketing mix modelling", "Each channel's estimated contribution to sales", "Two to three years of weekly data per channel", "Correlation, not proof; needs checking against tests"],
          ["Geo experiment", "Causal lift by region", "At least 10 to 20 comparable regions", "Not possible within Singapore alone"],
        ],
      },
    },
    {
      heading: "How much should long-term effects count?",
      paragraphs: [
        "A lot, if TV's job is to build the brand. The IPA's analysis of 996 campaigns by Les Binet and Peter Field found that short-term effects drive efficiency but long-term effects drive growth and profit, and that about 60% of budget on brand building and 40% on activation worked best. A 2024 UK study commissioned by Thinkbox, the UK TV industry's marketing body, found 58% of the profit from advertising arrived after the first 13 weeks.",
        "Both are UK evidence, and Thinkbox represents TV, so weigh them accordingly. The practical point holds: a test read only in the first few weeks will undervalue any channel whose job is building the brand, including YouTube and connected TV.",
      ],
    },
    {
      heading: "Where does connected TV fit?",
      paragraphs: [
        "Connected TV sits between the two. Ads on smart-TV streaming apps reach the living-room screen, but are bought and reported digitally, by impression and household. SG-TAM 2.0 now measures leading streaming apps, including YouTube, on smart TVs. Brands can run connected TV alongside broadcast, then compare them on reach and cost per reach and use brand lift surveys where available.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why does TV look ineffective in Google Analytics?",
      a: "Because GA4 credits the last tracked click. People who see a TV ad and then search or type in your address show up as search or direct traffic, not as TV.",
    },
    {
      q: "Who measures TV audiences in Singapore?",
      a: "SG-TAM, run by GfK (now part of NIQ) in partnership with IMDA. Since October 2024 it also measures leading streaming and social video apps on smart TVs and mobile devices.",
    },
    {
      q: "Can we run a geo test for TV in Singapore?",
      a: "Not within Singapore alone. Standard geo tools need at least 10 to 20 separate regions. Use planned on-off periods, brand lift surveys or marketing mix modelling instead.",
    },
    {
      q: "How much data does marketing mix modelling need?",
      a: "Google's Meridian guidance suggests at least two years of weekly data for regional models and three years for national models. Meta's Robyn asks for at least two years of weekly data.",
    },
    {
      q: "Are there limits on TV advertising for F&B brands in Singapore?",
      a: "Yes. Drinks graded D under Nutri-Grade cannot be advertised on any media, including TV, and IMDA's advertising code applies to free-to-air and linear subscription TV, though not streaming. Check the current rules for your products.",
    },
  ],
  relatedServices: ["programmatic-dooh-advertising", "performance-marketing"],
  sources: [
    {
      name: "NIQ: SG-TAM 2.0",
      url: "https://nielseniq.com/global/en/products/sg-tam-2-0/",
    },
    {
      name: "NIQ: Singapore rolls out SG-TAM 2.0 (29 October 2024)",
      url: "https://nielseniq.com/global/en/news-center/2024/singapore-rolls-out-sg-tam-2-0/",
    },
    {
      name: "Google Research: Zigmond and Stipp, Assessing a new advertising effect: measurement of the impact of television commercials on internet search queries (2010)",
      url: "https://research.google/pubs/pub39974/",
    },
    {
      name: "Du, Xu and Wilbur: Immediate responses of online brand search and price search to TV ads, Journal of Marketing (2019)",
      url: "https://sites.utexas.edu/rexdu/files/2024/01/immediate-responses-of-online-brand-search-and-price-search-to-tv-ads.pdf",
    },
    {
      name: "Google Meridian: Collect and organise your data",
      url: "https://developers.google.com/meridian/docs/user-guide/collect-data",
    },
    {
      name: "Google Meridian: Amount of data needed",
      url: "https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed",
    },
    {
      name: "Google Meridian: GeoX FAQs",
      url: "https://developers.google.com/meridian/geox/faqs",
    },
    {
      name: "Meta Robyn: Analyst's guide to MMM",
      url: "https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM/",
    },
    {
      name: "Meta GeoLift: Best practices",
      url: "https://github.com/facebookincubator/GeoLift-Legacy/blob/main/website/docs/Best%20Practices/BestPractices.md",
    },
    {
      name: "Google Research: Estimating ad effectiveness using geo experiments in a time-based regression framework (2017)",
      url: "https://research.google/pubs/estimating-ad-effectiveness-using-geo-experiments-in-a-time-based-regression-framework/",
    },
    {
      name: "Google Ads Help: About Brand Lift",
      url: "https://support.google.com/google-ads/answer/9049825",
    },
    {
      name: "Google Ads Help: About Search Lift",
      url: "https://support.google.com/google-ads/answer/14716878",
    },
    {
      name: "Google Trends Help: FAQ about Google Trends data",
      url: "https://support.google.com/trends/answer/4365533",
    },
    {
      name: "IPA: Binet and Field, The Long and the Short of It (2013)",
      url: "https://ipa.co.uk/media/5811/long_and_short_of_it_presentation_final.pdf",
    },
    {
      name: "Thinkbox: Profit Ability 2 (April 2024)",
      url: "https://www.thinkbox.tv/news-and-opinion/newsroom/profit-ability-2",
    },
    {
      name: "IMDA: Television and Radio Advertising and Sponsorship Code",
      url: "https://www.imda.gov.sg/-/media/imda/files/regulations-and-licensing/regulations/codes-of-practice/codes-of-practice-media/tv-and-radio-advertising-and-sponsorship-code.pdf",
    },
    {
      name: "Health Promotion Board: Nutri-Grade",
      url: "https://www.hpb.gov.sg/healthy-living/food-and-beverage/nutri-grade/",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
