import type { Insight } from "../../_lib/insights";

// Drawn from OpenAI's ChatGPT ads announcements, Ads Manager help centre and
// Ad Policies (v1.7, 20 Nov 2026), Google Ads help on ads in AI Overviews and
// AI Mode, Google's and Microsoft Advertising's own announcements, and
// OpenAI's crawler documentation (all checked December 2026). Status changes
// month to month: recheck every claim before each update.
const insight: Insight = {
  slug: "are-chatgpt-ads-worth-testing",
  title: "Are ChatGPT ads worth testing yet for Singapore brands?",
  metaTitle: "Are ChatGPT Ads Worth Testing in Singapore? | CPXi Asia",
  metaDescription:
    "ChatGPT ads are live in Singapore, self-serve, from SGD 25 a day. Who can run them, what OpenAI's policies rule out, how to measure a test and what to do first.",
  answer:
    "For many Singapore brands, a small, time-limited test is reasonable now. ChatGPT ads began rolling out in Singapore in September 2026, are self-serve and start at SGD 25 a day. But the product is in beta, OpenAI publishes no benchmarks, and only Free and Go users see ads. Its policies currently ban ads from government bodies and for individual property listings. Fund a test from experimental budget, tag every link and judge it against Google Search.",
  keyPoints: [
    "ChatGPT ads have been rolling out in Singapore since 23 September 2026, bought self-serve in Ads Manager or through OpenAI and partner agencies.",
    "Ads appear below ChatGPT's answer for logged-in adults on the Free and Go plans; Plus, Pro, Business, Enterprise and Edu users see none.",
    "OpenAI's ad policies currently prohibit ads from government bodies and government-affiliated entities, and ads for individual housing sales or rentals.",
    "The product is in beta with no cross-advertiser benchmarks, so a test should be small, time-limited and compared with Google Search on the same offer.",
    "Google already serves ads inside AI Overviews and AI Mode in Singapore through existing Search, Shopping and Performance Max campaigns.",
  ],
  sections: [
    {
      heading: "What are ChatGPT ads, and who sees them?",
      paragraphs: [
        "OpenAI began testing ads in ChatGPT in the US on 9 February 2026 and announced the rollout to Singapore, Indonesia, Malaysia, the Philippines, Thailand, Vietnam and Taiwan on 23 September 2026. By late October it reported ads in 89 countries.",
        "Ads are labelled as sponsored and sit below ChatGPT's answer, separate from it. OpenAI matches them to the conversation, the advertiser's landing page and \"context hints\" the advertiser supplies, not to exact-match keywords. Only logged-in adults on the Free and Go plans see ads. Paid Plus, Pro, Business, Enterprise and Edu plans are ad-free, and Free users can opt out in exchange for fewer free messages.",
        "OpenAI says ads do not influence ChatGPT's answers, advertisers receive only aggregate data, and it never sells customer data. It shows no ads to users who say, or are predicted to be, under 18, and none next to conversations about health, mental health or politics.",
      ],
    },
    {
      heading: "Can Singapore brands buy ChatGPT ads, and how?",
      paragraphs: [
        "Yes. OpenAI's Ads Manager help page lists Singapore as available for self-serve buying, provided the advertiser and billed legal entity are based in an available country. Brands can also buy through OpenAI's own ads team or partner agencies and technology platforms. The basics as of December 2026:",
      ],
      items: [
        { name: "Objectives and pricing", detail: "Views are bought on cost per thousand impressions (CPM) and clicks on cost per click (CPC). Conversion campaigns optimise towards conversions but are still charged per impression or click, not per conversion." },
        { name: "Minimum budget", detail: "SGD 25 a day for accounts billed in Singapore dollars." },
        { name: "Targeting", detail: "Country targeting is required; platform targeting is optional. Custom audiences built from your customer lists need at least 25,000 matched users, which rules them out for many Singapore B2B and luxury lists." },
        { name: "Reporting", detail: "Impressions, clicks, spend, click-through rate, average CPC and CPM, and conversions, with UTM parameters on links. Conversions are tracked with OpenAI's pixel or Conversions API." },
        { name: "Landing pages", detail: "Advertisers must allow OpenAI's OAI-AdsBot crawler to review landing pages." },
      ],
    },
    {
      heading: "Which advertisers can't run ChatGPT ads yet?",
      paragraphs: [
        "This matters more than budget for some sectors. OpenAI's Ad Policies (version 1.7, 20 November 2026) currently prohibit:",
      ],
      items: [
        { name: "Government", detail: "Ads from government bodies or government-affiliated entities, including public service announcements and government service information. The policy does not say whether statutory boards or government-linked companies count as affiliated, so check with OpenAI before planning." },
        { name: "Property listings", detail: "Ads for individual housing sales or rentals. Advertisers may link to listing platforms only if neither the ad nor the landing page mentions specific listings. The policy does not address brand ads for a development as a whole, so confirm with OpenAI before building a launch plan around them." },
        { name: "Politics and advocacy", detail: "Political ads and advocacy on public policy are not allowed." },
        { name: "Finance and health outside the US", detail: "Financial services ads need OpenAI's approval, and healthcare ads are generally prohibited outside the US." },
      ],
      after: [
        "So for a ministry, a statutory board or a developer selling units, the realistic route into ChatGPT today is organic: being cited in its answers, covered below.",
      ],
    },
    {
      heading: "How do ChatGPT ads compare with Google's and Microsoft's AI answer ads?",
      table: {
        columns: ["", "ChatGPT ads", "Google AI Overviews and AI Mode", "Microsoft Copilot and Bing AI answers"],
        rows: [
          ["Available in Singapore", "Yes, rolling out since 23 September 2026", "Yes, in English", "Microsoft says Copilot ads run in all English-speaking markets and Bing's AI answer ads in all markets except China"],
          ["How you buy", "Separate campaigns in ChatGPT Ads Manager or through partners", "Automatic for existing Search, Shopping and Performance Max campaigns; cannot be targeted or excluded on their own", "Through existing Microsoft Advertising campaigns, including Performance Max"],
          ["Matching", "Conversation context, landing page and context hints", "Broad match, AI Max and Performance Max match by context; exact and phrase match only on commercial queries", "Existing campaign keywords and signals"],
          ["Reporting", "Own dashboard, pixel and Conversions API", "Aggregated with the rest of the campaign", "Within Microsoft Advertising reporting"],
          ["Maturity", "Beta; no cross-advertiser benchmarks", "Scaling in 10 countries including Singapore (October 2026)", "Generally available"],
          ["Main drawback", "New account, new tracking and policy limits", "No separate control or reporting", "Smaller search share in Singapore than Google"],
        ],
      },
      after: [
        "If you run Google Search or Performance Max in Singapore, some of your ads may already be appearing in AI answers. ChatGPT is the only one of the three that needs a new campaign.",
      ],
    },
    {
      heading: "What results should you expect?",
      paragraphs: [
        "Nobody can say yet for Singapore. OpenAI's help centre states there are no cross-advertiser benchmarks. The figures published so far come from the platforms themselves or their measurement partners, mostly in the US:",
      ],
      items: [
        { name: "OpenAI (August 2026)", detail: "An unnamed ecommerce advertiser reported three times return on ad spend over 28 days, and a technology partner said over 80% of ad-driven ChatGPT traffic came from new customers." },
        { name: "OpenAI's measurement partners (October 2026)", detail: "One reported a cost per acquisition 15.3% below an advertiser's blended paid search figure; another found 93% of a retailer's visitors from ChatGPT ads were new." },
        { name: "Google (October 2026)", detail: "Click-through rates on sponsored and organic product listings in AI Mode were similar, based on two weeks of US data." },
      ],
      after: [
        "These are early, selected and self-reported. Treat them as a reason to test, not as a forecast.",
        "[CPXi to add: the anonymised result of our first ChatGPT ads test for a Singapore advertiser: category, objective, budget band and weeks run, CTR, CPC and conversion rate, compared with Google Search for the same offer over the same period.]",
      ],
    },
    {
      heading: "How should you run a first test?",
      items: [
        { name: "1. Check the policy first", detail: "Read OpenAI's Ad Policies for your category, especially government, property, finance and health, before writing a brief." },
        { name: "2. Pick one offer with clear intent", detail: "A product, service or enquiry people already research by asking questions, with a landing page that answers them." },
        { name: "3. Set the budget and time", detail: "A fixed experimental amount for four to six weeks, separate from proven channels, so a poor result costs little." },
        { name: "4. Track it separately", detail: "Install the pixel or Conversions API, tag every link with UTMs and log ChatGPT ads as their own source in GA4 and your CRM. Unpaid visits from ChatGPT also show as chatgpt.com referrals, so untagged ad traffic gets mixed in." },
        { name: "5. Compare like with like", detail: "Judge cost per lead or sale, and lead quality, against Google Search for the same offer and period." },
      ],
    },
    {
      heading: "What should you do before, or instead of, buying ads?",
      paragraphs: [
        "Make sure ChatGPT can find and cite you without paying. OpenAI says sites that block its OAI-SearchBot crawler in robots.txt will not appear in ChatGPT search answers, so check your robots.txt and firewall allow it. Its GPTBot crawler, which collects training data, is controlled separately.",
        "Then do the work that gets businesses named in AI answers: clear service pages, published case studies, consistent listings and reviews. ChatGPT's shopping results, which OpenAI says are not ads, are live only in the US as of December 2026.",
      ],
    },
  ],
  faqs: [
    {
      q: "Are ChatGPT ads available in Singapore?",
      a: "Yes. OpenAI announced the rollout to Singapore and six other Asian markets on 23 September 2026, and its Ads Manager help page lists Singapore as available for self-serve buying.",
    },
    {
      q: "What is the minimum budget for ChatGPT ads in Singapore?",
      a: "As of December 2026 the minimum daily budget is SGD 25 for accounts billed in Singapore dollars. Ads are charged per impression or per click, not per conversion.",
    },
    {
      q: "Can government agencies advertise on ChatGPT?",
      a: "Not currently. OpenAI's Ad Policies prohibit ads from government bodies and government-affiliated entities, including public service announcements. Check with OpenAI whether a statutory board or government-linked company counts as affiliated.",
    },
    {
      q: "Can property developers advertise on ChatGPT?",
      a: "Not for individual units. Ads for specific housing sales or rentals are prohibited, and listing platforms may advertise only without naming listings. The policy does not cover brand ads for a whole development, so confirm with OpenAI first.",
    },
    {
      q: "Do ChatGPT ads affect what ChatGPT recommends?",
      a: "OpenAI says ads do not influence ChatGPT's answers and are shown separately, below the answer. Being recommended in the answer itself depends on what trusted sources publish about your business.",
    },
    {
      q: "Do we need a separate campaign for Google's AI Overviews?",
      a: "No. In Singapore, eligible Search, Shopping and Performance Max campaigns can show in AI Overviews and AI Mode automatically. Google does not let you target or exclude those placements on their own.",
    },
  ],
  relatedServices: ["seo-ai-search-optimisation", "performance-marketing"],
  sources: [
    {
      name: "OpenAI: Testing ads in ChatGPT (9 February 2026, with later updates)",
      url: "https://openai.com/index/testing-ads-in-chatgpt/",
    },
    {
      name: "OpenAI: ChatGPT Ads expands to Southeast Asia and Taiwan (23 September 2026)",
      url: "https://openai.com/index/chatgpt-ads-expands-southeast-asia-taiwan/",
    },
    {
      name: "OpenAI: ChatGPT Ads expands to 26 new countries (21 October 2026)",
      url: "https://openai.com/index/chatgpt-ads-expands-26-new-countries/",
    },
    {
      name: "OpenAI: Ad Policies (version 1.7, 20 November 2026)",
      url: "https://openai.com/policies/ad-policies/",
    },
    {
      name: "OpenAI Help Center: Ads Manager availability",
      url: "https://help.openai.com/en/articles/20001245-ads-manager-availability",
    },
    {
      name: "OpenAI Help Center: Campaign objectives, budgets and targeting",
      url: "https://help.openai.com/en/articles/20001210",
    },
    {
      name: "OpenAI Help Center: Ads in ChatGPT, the basics",
      url: "https://help.openai.com/en/articles/20001207-ads-in-chatgpt-the-basics",
    },
    {
      name: "OpenAI Help Center: Advertiser guidance for allowing OpenAI web crawlers",
      url: "https://help.openai.com/en/articles/20001243-advertiser-guidance-for-allowing-openai-web-crawlers",
    },
    {
      name: "OpenAI: Expanding access to AI with ChatGPT ads (31 August 2026)",
      url: "https://openai.com/index/expanding-access-to-ai-with-chatgpt-ads/",
    },
    {
      name: "OpenAI: New ChatGPT ads format and measurement (5 October 2026)",
      url: "https://openai.com/index/new-chatgpt-ads-format-and-measurement/",
    },
    {
      name: "OpenAI developer docs: Overview of OpenAI crawlers",
      url: "https://developers.openai.com/api/docs/bots",
    },
    {
      name: "Google Ads Help: About ads in AI Overviews and AI Mode",
      url: "https://support.google.com/google-ads/answer/18826097",
    },
    {
      name: "Google: Ads in AI Mode go global (28 October 2026)",
      url: "https://blog.google/products/ads-commerce/ads-in-ai-mode-global/",
    },
    {
      name: "Microsoft Advertising: What's new this November (19 November 2026)",
      url: "https://about.ads.microsoft.com/en/blog/post/november-2026/put-ai-to-work-engaging-customers-in-more-places-whats-new-in-microsoft-advertising-this-november",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
