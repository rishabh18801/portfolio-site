/* Who may read the site.
 *
 * Search engines and link-preview fetchers stay welcome: they are how
 * recruiters find the site and how a shared link shows a card. AI training
 * and answer crawlers, and generic scraping tools, are refused.
 *
 * This stops honest bots and lazy scrapers. A determined scraper can fake a
 * browser's user agent; nothing a browser can display can be made uncopyable.
 */

/* robots.txt tokens for AI crawlers. Some (Google-Extended, Applebot-Extended)
   are robots.txt-only switches that never appear as a user agent. */
export const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "GoogleOther",
  "Applebot-Extended",
  "CCBot",
  "PerplexityBot",
  "Perplexity-User",
  "Bytespider",
  "TikTokSpider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "MistralAI-User",
  "DuckAssistBot",
  "YouBot",
  "AI2Bot",
  "Ai2Bot-Dolma",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "Omgili",
  "Timpibot",
  "PetalBot",
  "PanguBot",
  "Kangaroo Bot",
  "img2dataset",
  "Webzio-Extended",
  "iaskspider",
  "VelenPublicWebCrawler",
  "Brightbot",
  "Crawlspace",
  "Scrapy",
];

/* Libraries and headless browsers that scrapers use as-is. "node" and
   "undici" are deliberately absent: this site's own servers talk to each
   other with Node's fetch (the mirror's content, the contact forward). */
const SCRAPER_TOOLS = [
  "python-requests",
  "python-urllib",
  "python-httpx",
  "aiohttp",
  "scrapy",
  "go-http-client",
  "curl/",
  "wget/",
  "libwww-perl",
  "java/",
  "okhttp",
  "apache-httpclient",
  "headlesschrome",
  "phantomjs",
  "axios/",
  "node-fetch",
  "httpclient",
  "colly",
  "nutch",
  "zgrab",
];

/* Checked first. LinkedIn's preview bot, for one, calls itself
   "Apache-HttpClient", which the tool list would otherwise catch. */
const ALLOWED = [
  "googlebot",
  "google-inspectiontool",
  "bingbot",
  "duckduckbot",
  "yandexbot",
  "applebot/",
  "linkedinbot",
  "facebookexternalhit",
  "twitterbot",
  "whatsapp",
  "slackbot",
  "telegrambot",
  "discordbot",
];

const BLOCKED = [...AI_CRAWLERS.map((s) => s.toLowerCase()), ...SCRAPER_TOOLS];

export function isBlockedAgent(userAgent) {
  const ua = (userAgent || "").toLowerCase().trim();
  if (!ua) return true; // real browsers always send one
  if (ALLOWED.some((token) => ua.includes(token))) return false;
  return BLOCKED.some((token) => ua.includes(token));
}
