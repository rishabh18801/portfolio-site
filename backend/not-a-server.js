/* Running `npm start` in here used to climb to the repo root and launch the
   Next app from a folder that has no Next app in it. This says what to do
   instead. */

const lines = [
  "",
  "  backend/ is a library, not a server.",
  "",
  "  It has no port and no process of its own: the Next.js app in ../frontend",
  "  imports it through the @backend/* alias, and the API routes run inside",
  "  that one process.",
  "",
  "  Run the site from the repo root:",
  "",
  "      npm run dev                 start it (port 3000)",
  "      npm run dev -- -p 3001      start it on another port",
  "      npm run build && npm start  production build, then serve it",
  "",
  "  See backend/README.md for what lives in here and how to call the",
  "  services from a script of your own.",
  "",
];

console.log(lines.join("\n"));
process.exit(1);
