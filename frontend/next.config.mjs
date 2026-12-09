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
};

export default nextConfig;
