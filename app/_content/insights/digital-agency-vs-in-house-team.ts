import type { Insight } from "../../_lib/insights";

// Drawn from MOM's Occupational Wages 2025 (via its data.gov.sg dataset),
// CPF Board pages on 2026 contribution rates and the Skills Development Levy,
// MOM's notice-period rules, the ANA and WFA in-housing surveys, the 4A's/ANA
// compensation-model paper and Enterprise Singapore's EDGE Grant pages (all
// checked December 2026). No CPXi fees are quoted.
const insight: Insight = {
  slug: "digital-agency-vs-in-house-team",
  title: "Digital agency vs in-house team: which suits a Singapore brand?",
  metaTitle: "Digital Agency vs In-House Team in Singapore | CPXi Asia",
  metaDescription:
    "What an in-house digital marketing team really costs in Singapore, what agencies are better at, and why most large advertisers now run a hybrid of the two.",
  answer:
    "Most brands are best served by a hybrid. Keep strategy, brand knowledge and account ownership in-house, and use an agency for specialist skills, extra capacity and channels you run too rarely to staff. A fully in-house team suits brands with steady, high-volume work in a few channels. In Singapore, a three-person team costs roughly S$276,000 a year in median wages and employer CPF before bonuses, tools and recruitment.",
  keyPoints: [
    "82% of ANA members in the US have an in-house agency, yet 92% of those still use outside agencies.",
    "On 2025 median wages, a marketing manager, digital marketing professional and graphic designer cost about S$23,000 a month with employer CPF and the Skills Development Levy.",
    "In-house teams win on brand knowledge, speed and control; agencies win on breadth of skills, benchmarks across clients and cover when people leave.",
    "Brands move social and search work in-house first; data, analytics and specialist media are the work they most often keep outside.",
    "Whatever you choose, own your ad accounts, analytics and data, so you can change agency or staff without losing history.",
  ],
  sections: [
    {
      heading: "What do other brands do: in-house, agency or both?",
      paragraphs: [
        "Most large advertisers now do both. The US Association of National Advertisers' 2023 survey found 82% of its members had an in-house agency, up from 42% in 2008, but 92% of them still used outside agencies. Among brands using both, about 61% of the work was done in-house. The most common reason for sending work outside was a lack of internal capacity or specialist skills.",
        "The World Federation of Advertisers' 2023 survey of 45 multinationals found the same pattern: 66% had an in-house agency, and every one still used external agencies, often for overflow. They expected to bring social media buying in-house fastest, while only 11% planned to move more data, insight and analytics work inside.",
        "These surveys cover big global advertisers, not Singapore SMEs. But the direction is clear: the question is less \"agency or in-house?\" than \"which work belongs where?\"",
      ],
    },
    {
      heading: "What does an in-house digital marketing team cost in Singapore?",
      paragraphs: [
        "Start with MOM's Occupational Wages 2025, which gives median monthly gross wages in June 2025 for firms with 25 or more employees. Employers then add CPF at 17% for staff aged 55 and under, on wages up to the S$8,000 ordinary wage ceiling in 2026, and the Skills Development Levy of 0.25%, capped at S$11.25 a month per employee.",
      ],
      table: {
        columns: ["Role (MOM occupation)", "Median monthly gross wage", "With employer CPF and levy"],
        rows: [
          ["Marketing manager", "S$10,069", "about S$11,440"],
          ["Digital marketing professional", "S$5,623", "about S$6,590"],
          ["Graphic designer", "S$4,225", "about S$4,950"],
          ["Three-person team, per month", "S$19,917", "about S$22,980"],
          ["Three-person team, per year", "S$239,000", "about S$276,000"],
        ],
      },
      after: [
        "That is before bonuses, recruitment fees, training, laptops, leave cover and management time. Tools add more: SEO platforms such as Semrush and Ahrefs list plans from about US$130 to US$140 a month for a single user as of December 2026. Medians also hide wide ranges: a quarter of digital marketing professionals earn over S$7,754.",
        "A team of three also covers only part of digital marketing. Specialists in paid search, paid social, programmatic, analytics, SEO and marketing technology each command their own salaries.",
      ],
    },
    {
      heading: "When does an in-house team make more sense?",
      items: [
        { name: "Steady, high-volume work", detail: "Daily social content, always-on search or a busy ecommerce calendar keeps people fully used." },
        { name: "Deep product or regulatory knowledge", detail: "Finance, healthcare and property rules, or a complex product range, take time for an outsider to learn." },
        { name: "Speed and control", detail: "Approvals and changes happen without briefs, quotes or account managers in between." },
        { name: "Owning first-party data", detail: "CRM and customer data work needs people who understand your systems and can be trusted with them every day." },
      ],
      after: [
        "The drawbacks: people leave, and MOM's default notice period, when a contract sets none, is as short as one week for staff with under two years' service. A small team rarely has deep skills in every channel, sees only its own results with nothing to compare against, and can be stretched thin at peak periods.",
      ],
    },
    {
      heading: "When does an agency make more sense?",
      items: [
        { name: "Breadth of skills", detail: "Specialists in each channel, analytics and creative, without hiring each one." },
        { name: "Benchmarks", detail: "An agency running many accounts knows what a normal cost per lead or click-through rate looks like in your category." },
        { name: "Flexible capacity", detail: "Spend can rise for a launch or season and fall afterwards, without hiring or redundancy." },
        { name: "Continuity", detail: "When someone leaves, the agency covers the gap and the work continues." },
        { name: "Media access and tools", detail: "Agencies usually already pay for programmatic platforms, measurement tools and media owner relationships." },
      ],
      after: [
        "The drawbacks: an agency knows your business less well, every change goes through a brief, and its incentives may not match yours. Under a percentage-of-media fee, for example, the agency earns more when you spend more. Agreeing clear goals and reporting against them reduces this risk.",
      ],
    },
    {
      heading: "How do you make a hybrid model work?",
      paragraphs: [
        "Decide the split by task, not by department. A common arrangement:",
      ],
      items: [
        { name: "Keep in-house", detail: "Marketing strategy, budget decisions, brand voice, product knowledge, CRM ownership and approvals." },
        { name: "Share", detail: "Campaign planning and reporting, with one dashboard and one set of numbers both sides use." },
        { name: "Outsource", detail: "Specialist buying such as programmatic and out-of-home, technical tracking and analytics, SEO audits, large creative production and peak-season capacity." },
      ],
      after: [
        "Own your Google Ads, Meta, GA4 and Tag Manager accounts, and give the agency access rather than letting it hold them. Then you keep your history if you change agency or staff.",
        "[CPXi to add: how our current clients split the work: the share who work with an in-house marketing team, which tasks those teams most often keep, and which they hand to us, from a count of active accounts in 2026.]",
      ],
    },
    {
      heading: "How are agencies paid, and what should you ask?",
      paragraphs: [
        "A 2024 paper from the 4A's and ANA sets out the main models. Most agencies use one or a mix:",
      ],
      items: [
        { name: "Retainer", detail: "A fixed monthly fee for an agreed team or scope. Predictable, but check what happens when work exceeds it." },
        { name: "Project fee", detail: "A fixed price for a defined deliverable, such as a website audit or launch campaign." },
        { name: "Percentage of media", detail: "A commission on media spend. Simple, but the fee rises with spend whether or not the work does." },
        { name: "Performance-based", detail: "A base fee plus a bonus tied to agreed results. Only fair when both sides trust the tracking." },
      ],
      after: [
        "Whatever the model, ask who will work on your account and how much of their time you get, whether media costs are passed on at cost, who owns the accounts and creative, and how much notice either side must give.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is it cheaper to hire in-house or use an agency in Singapore?",
      a: "It depends on volume. A three-person in-house team costs about S$276,000 a year in 2025 median wages and employer CPF, before bonuses and tools. That is good value if the work keeps them busy all year, and expensive if you need many specialists for occasional campaigns.",
    },
    {
      q: "What does a digital marketing professional earn in Singapore?",
      a: "MOM's Occupational Wages 2025 gives a median monthly gross wage of S$5,623 for a digital marketing professional in June 2025, with the middle half earning between S$4,165 and S$7,754.",
    },
    {
      q: "Can an agency work alongside our in-house team?",
      a: "Yes, and most large advertisers work this way. Agree in writing which tasks each side owns, share one dashboard and one set of numbers, and keep account ownership with your company.",
    },
    {
      q: "Are there government grants for outsourced digital marketing?",
      a: "Mostly not for day-to-day marketing. Since 30 September 2026, Enterprise Singapore's EDGE Grant has replaced EDG, PSG and MRA. Its international branding support covers brand research, strategy and identity for overseas markets, but excludes marketing campaigns, social media management and website development. Check current rules with Enterprise Singapore.",
    },
    {
      q: "Which marketing work should stay in-house?",
      a: "Strategy, budget decisions, brand knowledge and ownership of your ad accounts, analytics and customer data. These are hard to rebuild if an agency or employee leaves.",
    },
  ],
  relatedServices: ["performance-marketing", "seo-ai-search-optimisation"],
  sources: [
    {
      name: "Ministry of Manpower: Occupational Wages 2025",
      url: "https://stats.mom.gov.sg/publications/statistical-tables-occupational-wages-2025/",
    },
    {
      name: "data.gov.sg (MOM): Resident Occupational Wages, June 2025",
      url: "https://data.gov.sg/datasets/d_9917e751f7498502f70052a940a3f312/view",
    },
    {
      name: "CPF Board: CPF-related changes taking place in 2026",
      url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know",
    },
    {
      name: "CPF Board: Skills Development Levy",
      url: "https://www.cpf.gov.sg/employer/employer-obligations/skills-development-levy",
    },
    {
      name: "Ministry of Manpower: Termination with notice",
      url: "https://www.mom.gov.sg/employment-practices/termination-of-employment/termination-with-notice",
    },
    {
      name: "ANA: The Continued Rise of the In-House Agency, 2023 edition",
      url: "https://www.ana.net/content/show/id/79185",
    },
    {
      name: "World Federation of Advertisers: In-housing set for rapid and continued growth at major multinationals (December 2023)",
      url: "https://wfanet.org/knowledge/item/2023/12/20/In-housing-set-for-rapid-and-continued-growth-at-major-multinationals",
    },
    {
      name: "4A's and ANA: Decoding Compensation Models (April 2024)",
      url: "https://www.aaaa.org/wp-content/uploads/4As-ANA-Decoding-Compensation-Models-and-Implementing-the-Right-Model.pdf",
    },
    {
      name: "Enterprise Singapore: FAQ on the EDGE Grant",
      url: "https://www.enterprisesg.gov.sg/resources/all-faqs/edge-grant",
    },
    {
      name: "Enterprise Singapore: EDGE Grant, international branding",
      url: "https://www.enterprisesg.gov.sg/financial-support/edge-grant/internationalisation/international-branding",
    },
    {
      name: "Semrush: Plans and pricing",
      url: "https://www.semrush.com/prices/",
    },
    {
      name: "Ahrefs: Pricing",
      url: "https://ahrefs.com/pricing",
    },
  ],
  published: "2026-12-05",
  updated: "2026-12-05",
};

export default insight;
