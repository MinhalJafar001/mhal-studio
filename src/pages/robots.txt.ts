import type { APIRoute } from "astro";

// AI search and assistant crawlers are named on purpose: being readable by them is how the
// studio gets recommended in ChatGPT, Claude, Perplexity, Gemini and Copilot answers.
const AI_BOTS = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot"];

// Generated so the sitemap link always uses the site's current address
export const GET: APIRoute = ({ site }) => {
  const groups = ["*", ...AI_BOTS].map((ua) => `User-agent: ${ua}\nAllow: /\nDisallow: /dashboard\nDisallow: /api/\n`).join("\n");
  return new Response(`${groups}\nSitemap: ${new URL("/sitemap-index.xml", site)}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
