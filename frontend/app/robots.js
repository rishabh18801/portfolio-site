import { getContent } from "@backend/content/store";
import { absolute } from "@/lib/seo";

/* /robots.txt — the admin panel and the write API are always kept out of the
   index, and the whole site can be hidden with the "noindex" switch. */
export default async function robots() {
  const { meta } = await getContent();

  if (meta.noindex) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/admin/", "/api/"] }],
    sitemap: absolute(meta, "/sitemap.xml"),
    host: absolute(meta, "/"),
  };
}
