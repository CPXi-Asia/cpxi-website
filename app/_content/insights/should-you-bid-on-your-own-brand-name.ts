import type { Insight } from "../../_lib/insights";

// Drawn from the published research on brand-keyword incrementality (Blake,
// Nosko and Tadelis's eBay experiments; Google's Search Ads Pause studies),
// Google Ads Help and policy pages checked on 2026-12-05, and the search
// practices on the performance marketing service page. No client is named.
const insight: Insight = {
  slug: "should-you-bid-on-your-own-brand-name",
  title: "Should a brand bid on its own name in Google Ads?",
  metaTitle: "Should You Bid on Your Own Brand in Google Ads? | CPXi Asia",
  metaDescription:
    "When paying for your own brand searches is worth it, what research says about brand ads, Google's trademark rules, and how to test it for your own brand.",
  answer:
    "It depends on who else is bidding. Brand clicks are usually cheap, but many would have reached you through your organic listing anyway. Bid on your brand when competitors, resellers or affiliates appear on it, when ads and other features push your organic result down, or during launches and promotions. If nobody else bids and your organic result dominates, test pausing brand ads, because that budget may work harder elsewhere.",
  keyPoints: [
    "Brand clicks are usually cheap, but many of them would have reached you through your organic listing anyway.",
    "Brand ads earn their cost when competitors, resellers or affiliates bid on your name, or when other results push your listing down.",
    "Google does not restrict trademarks as keywords, but trademark owners can complain about their use in competitors' ad text.",
    "A pause test or geo-split test shows how many brand clicks and sales your ads actually add.",
    "Keep brand terms in their own campaign, exclude them from Performance Max and report them separately from non-brand.",
  ],
  sections: [
    {
      heading: "Why pay for brand searches you might win anyway?",
      paragraphs: [
        "The concern is fair. Someone who types your brand name already knows you, and your website is usually the first organic result. If your ad takes the click, you may be paying for a visit you would have had for free.",
        "Brand clicks are usually cheap. Google's help pages note that higher quality ads can often lead to lower costs per click, and few ads are more relevant to a brand search than the brand's own.",
        "Cheap is not the same as incremental. The real question is how many of those clicks, and sales, would disappear if the ad stopped. That depends on who else appears on the results page, and it can be measured.",
      ],
    },
    {
      heading: "What does research say about whether brand ads add sales?",
      paragraphs: [
        "The best-known study comes from eBay. Economists Tom Blake, Chris Nosko and Steven Tadelis analysed experiments in which eBay stopped bidding on its brand terms (NBER working paper, 2014; Econometrica, 2015). When eBay paused brand ads on Yahoo! and Microsoft's search engine in 2012, about 99.5% of the lost click traffic came back through organic results, and a follow-up test on Google gave similar results. The authors found no measurable short-term benefit from eBay's brand-keyword ads.",
        "Context matters. eBay was one of the best-known brands online, and the authors note their results may not hold for small or new businesses with little brand recognition. Competitors also did not move in on eBay's name after it stopped.",
        "Google's own research points the other way, on average. A 2011 Google analysis of more than 400 paused accounts found that 89% of paid clicks were not replaced by organic clicks when ads were paused. A 2012 follow-up across 390 studies found that when the advertiser already held the top organic result, about half of ad clicks were incremental. These figures average many advertisers and search terms, not brand terms alone, and come from the company that sells the ads.",
        "Taken together, brand ads add least for famous brands with no rivals on their name, and more where the results page is contested. A test on your own account is the only reliable answer.",
      ],
    },
    {
      heading: "When is it worth bidding on your own brand name?",
      items: [
        { name: "Competitors bid on your name", detail: "A rival's ad can sit above your organic listing, so the first thing a ready buyer sees may be someone else's offer." },
        { name: "Resellers, marketplaces or affiliates bid on it", detail: "If they win the click, you may pay a margin or commission on a sale you could have made directly." },
        { name: "Your organic result is pushed down", detail: "Ads, Shopping listings, AI Overviews and other features can sit above the first organic result, especially on a phone screen. Google lists Singapore among the markets where ads can appear above, below or within AI Overviews." },
        { name: "You want to control the message", detail: "An ad lets you choose the headline, sitelinks and landing page, such as the current promotion or a store locator, rather than whatever page ranks." },
        { name: "Launches and promotions", detail: "New products and sale periods bring searches your site may not rank for yet, such as your brand plus a new model name." },
        { name: "Look-alike and misleading ads", detail: "Ads from unauthorised sellers or misleading offers that trade on your name are easier to spot, and to outrank, when you are active in your brand auction." },
      ],
      after: [
        "The drawback: you still pay for some clicks you would have received free. The aim is to keep that share small, not to assume it is zero.",
      ],
    },
    {
      heading: "When can you spend less on brand terms, or stop?",
      items: [
        { name: "Nobody else bids on your name", detail: "If the Auction insights report shows no other advertisers on your brand terms over several weeks, your ad is mostly competing with your own organic result." },
        { name: "Your organic result dominates", detail: "If your site is the first result, with sitelinks, and little sits above it on mobile, most searchers will find you without an ad." },
        { name: "The budget would work harder elsewhere", detail: "Money spent on clicks you would have won anyway could fund non-brand search or prospecting that reaches people who do not yet know you." },
      ],
      after: [
        "The drawback: stopping is not free either. Competitors can start bidding on your name at any time, so a paused brand campaign needs regular monitoring and a plan to restart quickly.",
      ],
    },
    {
      heading: "What can competitors do with your trademark in Google Ads?",
      paragraphs: [
        "Under Google Ads' trademark policy, Google does not restrict the use of trademarks as keywords. A competitor can bid on your brand name, and its ad can appear when people search for you.",
        "Ad text is treated differently. After a complaint from the trademark owner, Google may restrict competitors from using the trademark in their ad text, and anyone from using it in a misleading way. The trademark must appear in the ad itself, not only on the landing page.",
        "There are exceptions. Resellers and sellers of compatible products or parts may use the trademark if their landing page mainly sells those products and shows commercial information such as prices. Informational sites about the products, and ads using a word in its ordinary descriptive sense, are also allowed.",
        "Complaints go through the process linked from Google's trademark policy page and must name specific advertisers by their URLs. They apply only in the countries and industries where you have shown trademark rights. The drawback: a complaint limits what a rival's ad says, not whether it appears.",
      ],
    },
    {
      heading: "How can you test whether your brand ads add sales?",
      paragraphs: ["Run a controlled test before deciding. Three designs are common."],
      items: [
        { name: "Pause test", detail: "Switch brand ads off for a set period, then back on, and compare with the periods before and after. Drawback: seasonality, promotions and news can distort a simple before-and-after comparison." },
        { name: "Geo split", detail: "Turn brand ads off in some regions and keep them on in comparable ones. Google offers geo-based Conversion Lift for single-country Search campaigns through its account representatives. Drawback: Singapore is one compact market, so comparable regions are hard to find." },
        { name: "Brand-term holdout", detail: "Pause only some brand terms, such as brand-plus-product searches, and keep the core brand name live. Drawback: smaller samples, and searchers can switch to the terms still running." },
      ],
      after: [
        "Measure total clicks from brand searches (paid plus organic, from Google Ads and Search Console), total site conversions and revenue rather than only ad-attributed ones, and which competitors appear in Auction insights during the test. Divide the spend saved by the conversions lost to get an incremental cost per conversion, and compare it with your other channels.",
        "Run the test for several weeks and at least one full buying cycle, away from major sale periods. Products with long consideration periods, such as appliances, need longer.",
        "[CPXi to add: the anonymised result of a brand-term pause or holdout test CPXi has run for a Singapore advertiser: category, test design and length, share of paid brand clicks and conversions recovered by organic search, and whether competitors appeared on the brand terms during the pause.]",
      ],
    },
    {
      heading: "Which settings keep brand spend efficient?",
      items: [
        { name: "A separate brand campaign", detail: "Keep brand terms in their own campaign with their own budget, so cheap brand conversions do not flatter the results of non-brand campaigns." },
        { name: "Exact and phrase match on brand keywords", detail: "Tight match types keep the brand campaign on searches for your brand rather than loosely related ones." },
        { name: "Brand exclusions in Performance Max", detail: "In Performance Max, brand exclusions apply to Search, Shopping and YouTube search inventory, and you can choose whether Shopping ads may still show on brand searches." },
        { name: "Brand negatives in other Search campaigns", detail: "Add brand terms as negative keywords in non-brand and broad match campaigns, and use brand exclusions, which for Search campaigns are now managed in the AI Max settings." },
        { name: "Brand reported separately", detail: "Show brand and non-brand cost, conversions and return as separate lines. Blended figures hide how much new demand the account creates." },
      ],
      after: [
        "The drawback: more campaigns and exclusions mean more set-up and upkeep, and an exclusion set too broadly can block traffic you wanted.",
      ],
    },
    {
      heading: "How should a brand decide?",
      table: {
        columns: ["Situation", "Recommendation", "Drawback"],
        rows: [
          ["Competitors, resellers or affiliates bid on your name", "Bid on your brand in its own campaign; complain about trademark use in their ad text", "Some clicks would have come free; a complaint does not stop keyword bidding"],
          ["No other advertisers and a strong organic result", "Test a pause or lower bids, and check Auction insights every week", "A competitor may move in while you are off"],
          ["Organic result pushed down by ads, Shopping or AI Overviews on mobile", "Keep brand ads, with sitelinks to your key pages", "An ongoing cost, including for searchers who would have scrolled"],
          ["Product launch or promotion", "Run brand-plus-product ads with the offer for the period", "Spend rises and must be reported apart from non-brand"],
          ["Performance Max results include brand searches", "Add brand exclusions and report brand separately", "Performance Max will look weaker, but more honestly"],
          ["Unsure", "Run a controlled pause or holdout test", "Takes weeks and may cost some sales"],
        ],
      },
    },
  ],
  faqs: [
    {
      q: "Is bidding on your own brand name a waste of money?",
      a: "Not always. It is often wasteful when nobody else bids on your name and your organic result is at the top, but it protects sales when competitors, resellers or affiliates bid on it. A pause test shows which applies to you.",
    },
    {
      q: "Can competitors bid on my brand name in Google Ads?",
      a: "Yes. Google does not restrict trademarks as keywords, so competitors can bid on your brand name. Trademark owners can, however, file a complaint through Google's trademark policy to restrict competitors from using the trademark in their ad text.",
    },
    {
      q: "Does Performance Max spend money on my brand searches?",
      a: "It can, unless you exclude your brand. Brand exclusions in Performance Max cover Search, Shopping and YouTube search inventory, so brand searches stay in your separate brand campaign where they are reported clearly.",
    },
    {
      q: "How long should a brand ads pause test run?",
      a: "Several weeks and at least one full buying cycle, away from major sale periods. Measure total brand clicks, total conversions and competitor activity, not only ad account figures.",
    },
  ],
  relatedServices: ["performance-marketing", "seo-ai-search-optimisation"],
  sources: [
    {
      name: "Blake, Nosko and Tadelis: Consumer Heterogeneity and Paid Search Effectiveness: A Large Scale Field Experiment (NBER, 2014; Econometrica, 2015)",
      url: "https://www.nber.org/papers/w20171",
    },
    {
      name: "Google Research: Studies show search ads drive 89% incremental traffic (2011)",
      url: "https://research.google/blog/studies-show-search-ads-drive-89-incremental-traffic/",
    },
    {
      name: "Chan, Kumar, Ma and Koehler: Impact of Ranking of Organic Search Results on the Incrementality of Search Ads (Google, 2012)",
      url: "https://research.google/pubs/impact-of-ranking-of-organic-search-results-on-the-incrementality-of-search-ads/",
    },
    {
      name: "Google Ads policy: Trademarks",
      url: "https://support.google.com/adspolicy/answer/6118",
    },
    {
      name: "Google Ads Help: Apply brand exclusions to Performance Max or Search campaigns",
      url: "https://support.google.com/google-ads/answer/14505308",
    },
    {
      name: "Google Ads Help: About ads in AI-powered experiences in Google Search",
      url: "https://support.google.com/google-ads/answer/18826097",
    },
    {
      name: "Google Ads Help: About Ad Rank",
      url: "https://support.google.com/google-ads/answer/1722122",
    },
    {
      name: "Google Ads Help: Set up Conversion Lift based on geography",
      url: "https://support.google.com/google-ads/answer/14097193",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
