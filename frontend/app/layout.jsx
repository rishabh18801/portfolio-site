import "./globals.css";
import { getContent } from "@backend/content/store";
import { pageMetadata } from "@/lib/seo";

/* The whole site renders from the content store, so every request reads the
   current document rather than a build-time snapshot. The public chrome (nav,
   footer, content provider) lives in app/(site)/layout.jsx; the admin panel
   brings its own. */
export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const content = await getContent();
  const base = pageMetadata(content, { path: "/" });
  /* the template applies to pages that set their own title */
  return content.meta.titleTemplate
    ? { ...base, title: { default: content.meta.title, template: content.meta.titleTemplate } }
    : base;
}

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=IBM+Plex+Sans:wght@500;600&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {/* Reveal animations start at opacity 0; without JS they must still be readable. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans text-[16.5px] leading-[1.68]">{children}</body>
    </html>
  );
}
