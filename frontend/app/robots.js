import { getContent } from "@backend/content/store";
import { absolute } from "@/lib/seo";
import { AI_CRAWLERS } from "@/lib/bots";

/* /robots.txt — the admin panel and the write API are always kept out of the
   index, and the whole site can be hidden with the "noindex" switch. */
export default async function robots() {
  const { meta } = await getContent();

  if (meta.noindex) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      // AI training and answer crawlers may not read any of it.
      { userAgent: AI_CRAWLERS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/admin", "/admin/", "/api/"] },
    ],
    sitemap: absolute(meta, "/sitemap.xml"),
    host: absolute(meta, "/"),
  };
}
