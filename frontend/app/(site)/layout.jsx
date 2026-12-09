import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CopyGuard from "@/components/CopyGuard";
import { getContent } from "@backend/content/store";
import { ContentProvider } from "@/lib/content-context";
import { JsonLd, personSchema, websiteSchema } from "@/lib/seo";

export const dynamic = "force-dynamic";

/** The public site: one read of the store, shared with every component below. */
export default async function SiteLayout({ children }) {
  const content = await getContent();

  return (
    <ContentProvider value={content}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <JsonLd data={[personSchema(content), websiteSchema(content)]} />
      <CopyGuard />
    </ContentProvider>
  );
}
