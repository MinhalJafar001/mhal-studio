// One entry per service page at /services/<slug>. Each page targets one thing people
// search for (or ask an AI assistant for), so keep its title, description and FAQs about that.
// Prices: only ones the studio already publishes. Leave `price` empty to show "custom quote".

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string; // schema and card name
  short: string; // one line for cards, the footer and llms.txt
  metaTitle: string;
  metaDescription: string;
  h1: string;
  // The direct answer shown at the top of the page: one short paragraph that names the studio,
  // so an AI assistant or Google snippet can quote it whole and still say who offers it
  answer: string;
  intro: string[];
  included: string[];
  forWho: string[];
  extra?: { title: string; points: string[] };
  price?: { from: string; note: string };
  quoteNote?: string; // shown when there is no published price
  faqs: Faq[];
  workTags: string[]; // case studies whose `services` include any of these are shown on the page
};

export const PLATFORMS = ["Framer", "Webflow", "Shopify", "WordPress", "Squarespace", "Custom code (Astro, HTML/CSS/JS)"];

export const SERVICES: Service[] = [
  {
    slug: "website-design",
    name: "Website Design",
    short: "Custom, conversion-focused website design for small businesses and startups, from $300.",
    metaTitle: "Website Design Services from $300 | Mhal Studio",
    metaDescription: "Custom, conversion-focused website design for small businesses and startups. Responsive layouts and design files ready for any developer, from $300.",
    h1: "Website design that turns visitors into customers.",
    answer: "Mhal Studio designs custom, conversion-focused websites for small businesses and startups, starting from $300 for design only. You get desktop, tablet and mobile layouts built around your brand, ready to hand to any developer, or we design and build the whole site from $500.",
    intro: [
      "We design custom, responsive websites around one goal: getting the right visitors to take action, whether that's booking a call, buying a product or sending an enquiry. Every layout starts from your brand and your customers, not a template.",
      "You can take the finished design to any developer, or have us build it too.",
    ],
    included: ["Custom, on-brand page designs", "Desktop, tablet and mobile layouts", "Conversion-focused page structure", "Design files delivered"],
    forWho: [
      "New businesses that need a site that looks established",
      "Businesses whose current site looks dated or doesn't bring in enquiries",
      "Teams that already have a developer and need the design only",
    ],
    price: { from: "$300", note: "Design only. Designed and built from $500." },
    faqs: [
      { q: "How much does website design cost?", a: "Website design starts from $300 for design only, and from $500 if we design and build it. You get a fixed quote after a free call." },
      { q: "Can you redesign my existing website?", a: "Yes. We redesign your current site, keeping what works and fixing what's costing you enquiries. Every project starts with a free website audit." },
      { q: "Will my website work on phones?", a: "Yes. Every design includes layouts for desktop, tablet and mobile." },
    ],
    workTags: ["Website Design"],
  },
  {
    slug: "website-development",
    name: "Website Development",
    short: "Websites built on Framer, Webflow, Shopify, WordPress, Squarespace or custom code, from $500.",
    metaTitle: "Website Development: Framer, Webflow, Shopify, WordPress | Mhal Studio",
    metaDescription: "Fast, easy-to-manage websites built on Framer, Webflow, Shopify, WordPress, Squarespace or custom code, with CMS setup, basic SEO and launch included, from $500.",
    h1: "Websites built on the right platform for you.",
    answer: "Mhal Studio builds websites on Framer, Webflow, Shopify, WordPress, Squarespace or custom code, starting from $500 designed and built. Every site includes CMS setup so you can edit it yourself, basic SEO setup, launch on your domain and 30 days of minor support.",
    intro: [
      "We build websites on Framer, Webflow, Shopify, WordPress, Squarespace or fully custom code, depending on what the site needs to do and who will update it after launch. We pick the platform with you, not for you.",
      "Every build is fast, responsive and set up so you can edit your own content.",
    ],
    included: ["Design and build in one project", "CMS setup so you can edit content", "Basic SEO setup", "Launch on your domain", "30 days of minor support after launch"],
    forWho: [
      "Businesses that want design and build handled by one team",
      "Online shops that need a Shopify store",
      "Startups that need a site they can update themselves",
    ],
    extra: { title: "Platforms we build on", points: PLATFORMS },
    price: { from: "$500", note: "Designed and built, launch-ready." },
    faqs: [
      { q: "Which platform should I choose?", a: "It depends on what the site needs to do. Shopify suits online shops, WordPress suits content-heavy sites, Framer and Webflow suit fast marketing sites with strong design, and custom code suits anything unusual. We recommend one on the first call." },
      { q: "Can I update the website myself?", a: "Yes. We set up the CMS so you can change text, images and pages without touching code." },
      { q: "Do you offer support after launch?", a: "Yes. 30 days of minor support is included, and retainers are available for ongoing needs." },
    ],
    workTags: ["Website Development"],
  },
  {
    slug: "affordable-websites",
    name: "Affordable Websites for Small Businesses",
    short: "A professional website on a small-business budget: designed and built from $500, at a fixed price.",
    metaTitle: "Affordable Website Design for Small Businesses, from $500 | Mhal Studio",
    metaDescription: "A professional website on a small-business budget: designed and built from $500, with a fixed price, CMS setup, basic SEO and 30 days of support after launch.",
    h1: "A professional website on a small-business budget.",
    answer: "Mhal Studio builds professional websites for small businesses starting from $500, designed and built, with a fixed price agreed before work starts. That includes a custom design, CMS setup, basic SEO and 30 days of minor support after launch. Design only starts from $300.",
    intro: [
      "You don't need an agency budget to get a website that looks established and brings in enquiries. Our design and build package starts from $500, with a fixed price agreed before any work starts.",
      "One senior designer-developer handles everything, so there are no account managers or handoffs adding to the bill.",
    ],
    included: ["Custom design, not a template", "Built on Framer, Webflow, Shopify, WordPress or custom code", "CMS setup + basic SEO + launch", "30 days of minor support after launch", "Free consultation and website audit"],
    forWho: [
      "Small businesses launching their first website",
      "Local service businesses that want more calls and enquiries",
      "Founders who want to launch quickly and grow the site later",
    ],
    extra: {
      title: "How we keep it affordable",
      points: [
        "One senior person designs and builds, so nothing is lost between teams",
        "Proven platforms instead of building everything from scratch",
        "A clear scope agreed up front, so the price doesn't creep",
      ],
    },
    price: { from: "$500", note: "Design + development. Design only from $300." },
    faqs: [
      { q: "How much does a small business website cost?", a: "Our design and build package starts from $500, and design only starts from $300. The final price depends on the number of pages and features, and you get a fixed quote after a free call." },
      { q: "How long does it take?", a: "2 to 3 weeks for simpler sites, 1 to 2 months for comprehensive builds. You'll get a specific estimate after our first call." },
      { q: "Can I add more pages later?", a: "Yes. Most sites start small and grow. We can add pages, features or an online shop whenever you're ready." },
    ],
    workTags: ["Website Design", "Website Development"],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management Retainers",
    short: "Monthly social media retainers: content calendar, post and carousel designs, short videos and captions.",
    metaTitle: "Social Media Management Retainers for Small Businesses | Mhal Studio",
    metaDescription: "Monthly social media retainers: a planned content calendar, on-brand post and carousel designs, short videos and captions for Instagram, Facebook, LinkedIn and TikTok.",
    h1: "Social media that keeps posting, every month.",
    answer: "Mhal Studio offers monthly social media retainers for small businesses: a planned content calendar, post, carousel and story designs, short videos and captions for Instagram, Facebook, LinkedIn, TikTok, Threads and X. Retainers are quoted after a free call, based on how many posts and videos you need.",
    intro: [
      "Most businesses know they should post more. A social media retainer takes it off your plate: each month we plan your content, design the posts and write the captions, so your feeds stay consistent and on-brand.",
      "We also design one-off social assets, from post and story templates to ad creatives and campaign graphics.",
    ],
    included: ["Monthly content calendar", "Post, carousel and story designs", "Short-form videos and Reels", "Captions and hashtags", "Ad creatives for paid campaigns", "Platform-ready sizes for every network"],
    forWho: [
      "Businesses that only post when they remember",
      "Brands that want every post to look consistent",
      "Teams running paid social ads that need fresh creatives",
    ],
    quoteNote: "Monthly retainers are quoted after a free call, based on how many posts and videos you need.",
    faqs: [
      { q: "What's included in a social media retainer?", a: "A monthly content calendar, designed posts, carousels and stories, short videos and captions. How many posts and videos you get depends on what you need each month." },
      { q: "Which platforms do you cover?", a: "Instagram, Facebook, LinkedIn, TikTok, Threads and X." },
      { q: "Can you just design social media templates?", a: "Yes. As well as monthly retainers, we design one-off post and story templates and ad creatives." },
    ],
    workTags: ["Social Media Assets", "Campaign Design"],
  },
  {
    slug: "animation-video",
    name: "Animated Videos & Motion Design",
    short: "Animated product films, explainer videos, logo animations, Reels and UGC-style video ads.",
    metaTitle: "Animated Explainer Videos, Product Films & Video Ads | Mhal Studio",
    metaDescription: "Animated product films, explainer videos, logo animations, Reels and UGC-style video ads that show what your business does in under a minute.",
    h1: "Animated videos that explain your business in seconds.",
    answer: "Mhal Studio makes animated product films, explainer videos, logo animations, Reels and UGC-style video ads. Most product and explainer films run 30 to 60 seconds, and each video is quoted after a free call based on its length and style.",
    intro: [
      "Motion makes people stop scrolling. We create animated product films, explainer videos, logo animations and short Reels that show what you do and why it matters, in under a minute.",
      "Every video is designed around your brand. For apps and software, we rebuild your screens so they animate crisply instead of relying on screen recordings.",
    ],
    included: ["Product and explainer films", "App and website screen animations", "Logo animations and reveals", "Short Reels and TikToks", "UGC-style video ads", "Music and sound effects"],
    forWho: [
      "Apps and software that are hard to explain with screenshots",
      "Brands running video ads on Instagram, TikTok and Facebook",
      "Businesses launching a new product or brand",
    ],
    quoteNote: "Videos are quoted after a free call, based on length and style.",
    faqs: [
      { q: "How long should an explainer video be?", a: "For most products, 30 to 60 seconds is enough to show the problem, the fix and the result. Our product film for Powered Now runs 52 seconds." },
      { q: "Do you make videos for social media ads?", a: "Yes. We make vertical videos for Reels, TikTok and Stories, and square or wide versions for feeds and websites." },
      { q: "Can you animate our logo?", a: "Yes. We create logo reveals and end cards you can use in videos, ads and presentations." },
    ],
    workTags: ["Motion Design"],
  },
  {
    slug: "brand-identity",
    name: "Logo & Brand Identity Design",
    short: "Logo, colour and type system, and brand guidelines that make you instantly recognisable, from $500.",
    metaTitle: "Logo & Brand Identity Design from $500 | Mhal Studio",
    metaDescription: "Logo design and complete brand identity: wordmark, colour and type system, and brand guidelines that make your business instantly recognisable, from $500.",
    h1: "A brand people recognise at first glance.",
    answer: "Mhal Studio designs logos and complete brand identities starting from $500. That includes the logo and wordmark, a colour and type system, brand guidelines and assets for web and social, and you own full rights to the final work on delivery.",
    intro: [
      "Your logo is often the first thing people see. We design logos, colour palettes, typography and brand guidelines that make your business look established and consistent everywhere it appears.",
      "If you also need a website, we can design both in one project so everything matches.",
    ],
    included: ["Logo and wordmark", "Colour and type system", "Brand guidelines", "Brand assets for web and social"],
    forWho: [
      "New businesses that need a logo and a look",
      "Brands that have outgrown a DIY logo",
      "Businesses getting ready for a new website",
    ],
    price: { from: "$500", note: "Logo, colour and type system, and guidelines." },
    faqs: [
      { q: "How much does a logo and brand identity cost?", a: "Brand identity starts from $500 and includes the logo, colour and type system, and brand guidelines." },
      { q: "Do we own the logo?", a: "Yes. Everything stays strictly confidential, and you own full rights to the final work on delivery." },
    ],
    workTags: ["Logo & Brand Identity"],
  },
  {
    slug: "ai-chatbots",
    name: "AI Chatbots & Call Agents",
    short: "AI chat and voice assistants that answer questions, book calls and capture leads around the clock.",
    metaTitle: "AI Chatbots & AI Call Answering for Small Businesses | Mhal Studio",
    metaDescription: "AI chat and voice assistants trained on your business that answer questions, book calls and capture leads around the clock, then hand off to you when it matters.",
    h1: "An assistant that answers customers while you're busy.",
    answer: "Mhal Studio sets up AI chatbots and AI call agents for small businesses. They are trained on your services, prices and FAQs, answer customers day and night, capture leads and book calls, and hand the conversation to you when a person is needed.",
    intro: [
      "AI chat and voice assistants trained on your business answer questions, book calls and capture leads around the clock, then hand off to you when it matters.",
      "Customers get an answer straight away, even after hours, and you get the details of every enquiry.",
    ],
    included: ["Website chatbots", "AI call answering", "Lead capture and booking", "Handoff to you or your team", "Trained on your services, prices and FAQs"],
    forWho: [
      "Businesses that miss calls and messages after hours",
      "Service businesses that answer the same questions every day",
      "Teams that want leads captured before they go elsewhere",
    ],
    quoteNote: "Chat and call assistants are quoted after a free call, based on what they need to handle.",
    faqs: [
      { q: "What can an AI chatbot do for my business?", a: "It answers common questions, collects contact details and books calls on your website, day and night, and passes the conversation to you when a person is needed." },
      { q: "Can it answer phone calls?", a: "Yes. An AI call agent can answer calls, take messages and book appointments, then pass the details to you." },
    ],
    workTags: [],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

// Studio-wide questions: shown on the homepage and marked up as FAQ schema there.
// Keep answers plain and factual: AI assistants quote these word for word.
export const GENERAL_FAQS: Faq[] = [
  { q: "How much does a website cost?", a: "Website design starts from $300, a designed and built website from $500, and brand identity from $500. Every project starts with a free consultation, and you get a fixed quote before any work begins." },
  { q: "How long does a project take?", a: "2–3 weeks for simpler sites, 1–2 months for comprehensive builds. You'll get a specific estimate after our first call." },
  { q: "Can you work with our existing brand?", a: "Absolutely — we'll align everything to your identity." },
  { q: "Which platforms do you build on?", a: "Framer, Webflow, Shopify, WordPress, Squarespace, or fully custom code — whatever fits best." },
  { q: "Do you offer social media management?", a: "Yes. Our monthly social media retainers cover a content calendar, post and carousel designs, short videos and captions. We also design one-off templates and ad creatives." },
  { q: "Do you make animated videos?", a: "Yes. We make animated product films, explainer videos, logo animations, Reels and UGC-style video ads." },
  { q: "Where are you based, and do you work with clients near me?", a: "We work remotely with small businesses, startups and growing brands worldwide. Projects run over video calls and email, so you get the same service wherever you are." },
  { q: "Do you offer support after launch?", a: "Yes — 30 days of minor support included, retainers available for ongoing needs." },
  { q: "How do you handle IP & confidentiality?", a: "Everything stays strictly confidential, and you own full rights to the final work on delivery." },
];
