import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  /* The backend lives in ../backend, outside this app's directory. Next has to
     be told it may compile files from there, and traced from the repo root so
     a standalone build picks them up. */
  experimental: { externalDir: true },
  outputFileTracingRoot: root,

  /* lets a verification build run without clobbering a live dev server's .next:
     NEXT_DIST_DIR=.next-check npx next build */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  /* backend/ is compiled from outside this directory, so Node would look for
     its packages in backend/node_modules and the repo root. Everything is
     installed once, here, and both deploy pipelines only run an install in
     frontend/ - so point webpack at this node_modules for those files too. */
  webpack: (config) => {
    config.resolve.modules = [
      ...(config.resolve.modules || []),
      path.join(here, "node_modules"),
    ];
    return config;
  },

  /* On a mirror (CONTENT_ORIGIN set), images and PDFs uploaded through the
     origin's admin panel exist only there: fetch any upload this deployment
     does not have itself from the origin. */
  async rewrites() {
    const origin = process.env.CONTENT_ORIGIN?.replace(/\/+$/, "");
    if (!origin) return [];
    return { fallback: [{ source: "/uploads/:path*", destination: `${origin}/uploads/:path*` }] };
  },
};

export default nextConfig;
