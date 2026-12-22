import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { AREA_SERVED, BOOKING_URL, EMAIL, LOCATION, PHONE, REMOTE_LINE, SITE_URL } from "../lib/site";
import { GENERAL_FAQS, PLATFORMS, SERVICES } from "../lib/services";

// /llms.txt: a plain-text summary of the studio for AI assistants (llmstxt.org format).
// Built from the same data as the pages, so it never drifts from what the site says.
export const GET: APIRoute = async () => {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const work = (await getCollection("work")).sort((a, b) => a.data.order - b.data.order);
  const guides = (await getCollection("guides")).sort((a, b) => a.data.order - b.data.order);
  const where = [LOCATION.city, LOCATION.region, LOCATION.country].filter(Boolean).join(", ");

  const lines = [
    "# Mhal Studio",
    "",
    "> Mhal Studio is a boutique web design and development studio for small businesses, startups and growing brands. We design and build websites from $500, and offer brand identity, monthly social media retainers, animated videos and AI chatbots.",
    "",
    REMOTE_LINE,
    where ? `Based in: ${where}.` : "",
    `Area served: ${AREA_SERVED.join(", ")}.`,
    `Platforms: ${PLATFORMS.join(", ")}.`,
    `Contact: ${EMAIL}, ${PHONE}. Free consultation: ${BOOKING_URL}`,
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${s.name}](${url(`/services/${s.slug}`)}): ${s.answer}`),
    "",
    "## Pricing",
    "",
    ...SERVICES.filter((s) => s.price).map((s) => `- ${s.name}: from ${s.price!.from}. ${s.price!.note}`),
    "- Social media retainers, animated videos and AI chatbots: custom quote after a free call.",
    "",
    "## Case studies",
    "",
    ...work.map((p) => `- [${p.data.client}](${url(`/work/${p.id}`)}): ${p.data.category}. ${p.data.summary}`),
    "",
    "## Guides",
    "",
    ...guides.flatMap((g) => [`### [${g.data.title}](${url(`/guides/${g.id}`)})`, "", g.data.answer, ""]),
    "## Frequently asked questions",
    "",
    ...GENERAL_FAQS.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Pages",
    "",
    `- [Home](${url("/")})`,
    `- [Services](${url("/services")})`,
    `- [Work](${url("/work")})`,
    `- [Guides](${url("/guides")})`,
    `- [About](${url("/about")})`,
    `- [Contact](${url("/contact")})`,
    "",
  ];

  return new Response(lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
