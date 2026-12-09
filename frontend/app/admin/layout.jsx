export const metadata = {
  title: "Portfolio admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/** The panel sits outside the public chrome — no nav, no footer. */
export default function AdminLayout({ children }) {
  return children;
}
