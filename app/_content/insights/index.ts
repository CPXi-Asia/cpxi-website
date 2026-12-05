import type { Insight } from "../../_lib/insights";
import cdpVsCrm from "./cdp-vs-crm";
import howAiAssistantsChoose from "./how-ai-assistants-choose-businesses-to-recommend";
import howToProveOoh from "./how-to-prove-out-of-home-advertising-works";
import programmaticVsGdn from "./programmatic-vs-google-display-network";
import bidOnOwnBrand from "./should-you-bid-on-your-own-brand-name";
import ga4VsAdPlatforms from "./why-ga4-doesnt-match-your-ad-platforms";

export const INSIGHT_ENTRIES: Insight[] = [
  programmaticVsGdn,
  howToProveOoh,
  bidOnOwnBrand,
  ga4VsAdPlatforms,
  howAiAssistantsChoose,
  cdpVsCrm,
];
