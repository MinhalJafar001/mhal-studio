// Studio contact details, shared across the site
export const SITE_NAME = "Mhal Studio";
// The one public address: canonical links, the sitemap, schema and llms.txt all use it,
// so search engines and AI assistants never see the vercel.app address as the "real" site.
export const SITE_URL = "https://mhalstudio.com";
export const EMAIL = "connect@mhalstudio.com";
export const PHONE = "+1 (802) 721-9410";
export const PHONE_HREF = "tel:+18027219410";
export const PHONE_E164 = "+18027219410";
export const BOOKING_URL = "https://cal.com/minhaljafar/15min";
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/mhalstudio/" },
  { label: "Threads", href: "https://www.threads.com/@mhalstudio" },
];

// Where the studio is and who it serves. Search engines and AI assistants answer
// "near me" and "in my city" questions from this, so keep it identical to the
// Google Business Profile and every directory listing.
// Leave city and country empty to describe the studio as remote-only.
export const LOCATION = {
  city: "",
  region: "",
  country: "", // two-letter code, e.g. "US"
};
export const AREA_SERVED = ["Worldwide"];
export const REMOTE_LINE = "We work remotely with small businesses, startups and growing brands worldwide.";
