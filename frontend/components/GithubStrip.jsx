import { Ico } from "./icons";
import { Reveal, SectionBg, SectionHead } from "./ui";

/* Server component: pulls public repos from the GitHub REST API at build /
   revalidation time. If GitHub is unreachable or rate-limits the request, the
   section quietly falls back to a link instead of showing an error.

   Two modes. With a pinned list (Admin → Pinned repositories) it shows exactly
   those repos in that order, so the section reflects the work worth showing
   rather than whatever was touched last. With an empty list it falls back to
   the most recently pushed.

   Dates come from `pushed_at`, the last commit — not `updated_at`, which
   GitHub also bumps for metadata changes like renaming a repo or editing its
   description, and which therefore reports a date older than the real one. */
async function getRepos(GITHUB_USER, pinned = []) {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;

    const live = data.filter((r) => !r.fork);
    if (!pinned.length) return live.slice(0, 6);

    /* keep the panel's order, and silently skip a name that no longer exists */
    const byName = new Map(live.map((r) => [r.name.toLowerCase(), r]));
    return pinned.map((name) => byName.get(String(name).toLowerCase())).filter(Boolean);
  } catch {
    return null;
  }
}

export default async function GithubStrip({ user, profile: PROFILE, pinned = [] }) {
  const GITHUB_USER = user;
  const repos = await getRepos(GITHUB_USER, pinned);
  const curated = pinned.length > 0;

  return (
    <section className="relative overflow-clip border-b border-line bg-surface">
      <SectionBg src="/bg/experience.webp" tone="surface" veilClass="bg-gradient-to-b from-surface/55 via-surface/25 to-surface/35" />
      <div className="wrap relative py-16">
        <SectionHead
          n="OSS"
          title={curated ? "Selected repositories" : "Recently updated repositories"}
          action={
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn py-2.5 font-mono text-[12.5px] text-accent hover:border-accent/40"
            >
              {PROFILE.githubLabel} <Ico.arrow />
            </a>
          }
        />

        {repos && repos.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.05}>
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex h-full flex-col gap-2.5 p-5 no-underline"
                >
                  <div className="flex items-center gap-2 text-ink transition-colors group-hover:text-accent">
                    <Ico.github />
                    <span className="truncate font-mono text-[13.5px] font-semibold">{r.name}</span>
                  </div>
                  <p className="line-clamp-2 text-[13.5px] leading-relaxed text-ink2">
                    {r.description || "No description yet."}
                  </p>
                  <div className="mt-auto flex items-center gap-4 border-t border-lineSoft pt-3 font-mono text-[11.5px] text-muted">
                    {r.language ? (
                      <span className="inline-flex items-center gap-1.5 text-ink2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {r.language}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1">
                      <Ico.star /> {r.stargazers_count}
                    </span>
                    <span className="ml-auto">
                      {new Date(r.pushed_at).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-[14.5px] text-muted">
            GitHub did not answer this request.{" "}
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-accent link-underline">
              Open the profile directly
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
