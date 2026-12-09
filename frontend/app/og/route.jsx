import { ImageResponse } from "next/og";
import { getContent } from "@backend/content/store";

export const dynamic = "force-dynamic";

const clip = (text, n) => (text && text.length > n ? `${text.slice(0, n)}…` : text || "");

/* /og?title=…&subtitle=… — the 1200×630 card used for links shared on social
   and in chat apps, drawn from the live content so it never goes stale. Set a
   custom image in the panel (Site & SEO → Social share image) to override it.
   Satori needs an explicit display on every element, and one text child. */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const { profile, meta } = await getContent();

  const title = clip(searchParams.get("title") || meta.title, 90);
  const subtitle = clip(searchParams.get("subtitle") || meta.ogDescription || meta.description, 150);
  const byline = `${profile.name} · ${profile.location}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #ffffff 0%, #eef1fd 55%, #e4e8ee 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 99, background: "#2d4ad0" }} />
          <div style={{ display: "flex", marginLeft: 16, fontSize: 24, color: "#3c4654" }}>{byline}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 700, color: "#10151c", lineHeight: 1.1 }}>
            {title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              maxWidth: 950,
              fontSize: 28,
              color: "#3c4654",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", height: 3, width: 64, background: "#2d4ad0" }} />
          <div style={{ display: "flex", marginLeft: 18, fontSize: 22, color: "#6b7683" }}>{meta.jobTitle}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
