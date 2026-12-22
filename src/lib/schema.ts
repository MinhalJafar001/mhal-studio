// Structured data (JSON-LD) shared by every page. Google uses it for rich results, and AI
// assistants use it to work out who the studio is, what it sells and where it works.
import { AREA_SERVED, EMAIL, LOCATION, PHONE_E164, SITE_NAME, SITE_URL, SOCIALS } from "./site";
import { SERVICES, type Faq, type Service } from "./services";

export const ORG_ID = `${SITE_URL}/#organization`;
const url = (path: string) => new URL(path, SITE_URL).href;

const address = LOCATION.country
  ? {
      "@type": "PostalAddress",
      ...(LOCATION.city && { addressLocality: LOCATION.city }),
      ...(LOCATION.region && { addressRegion: LOCATION.region }),
      addressCountry: LOCATION.country,
    }
  : undefined;

const offer = (s: Service) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name: s.name, url: url(`/services/${s.slug}`) },
  ...(s.price && {
    priceSpecification: { "@type": "PriceSpecification", minPrice: Number(s.price.from.replace(/[^0-9.]/g, "")), priceCurrency: "USD" },
  }),
});

export const organization = () => ({
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: url("/"),
  logo: url("/icon-512.png"),
  image: url("/og-image.jpg"),
  description:
    "Mhal Studio is a boutique web design and development studio. We design and build websites on Framer, Webflow, Shopify, WordPress, Squarespace or custom code, and offer brand identity, social media retainers, animated videos and AI chatbots.",
  email: EMAIL,
  telephone: PHONE_E164,
  priceRange: "$$",
  ...(address && { address }),
  areaServed: AREA_SERVED,
  knowsAbout: ["Website design", "Website development", "Framer", "Webflow", "Shopify", "WordPress", "Squarespace", "Search engine optimisation", "Brand identity", "Social media management", "Motion design", "AI chatbots"],
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: EMAIL, telephone: PHONE_E164, availableLanguage: ["English"] },
  sameAs: SOCIALS.map((s) => s.href),
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: SERVICES.map(offer) },
});

export const website = () => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: url("/"),
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
});

export const faqPage = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: url(it.path) })),
});

export const service = (s: Service) => ({
  "@type": "Service",
  "@id": `${url(`/services/${s.slug}`)}#service`,
  name: s.name,
  serviceType: s.name,
  description: s.metaDescription,
  url: url(`/services/${s.slug}`),
  provider: { "@id": ORG_ID },
  areaServed: AREA_SERVED,
  ...(s.price && { offers: offer(s) }),
});
