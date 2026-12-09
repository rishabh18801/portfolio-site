# backend

Everything the site runs on that is not a React component: the content store,
authentication, validation and the services the API routes call.

Nothing in here imports Next, React or any web framework. Functions take and
return plain data and throw `HttpError` (see `errors.js`) or `ValidationError`
when something is wrong; `frontend/lib/http.js` turns those into responses.
That is what keeps the boundary honest — if a file in here needs `next`, it is
in the wrong folder.

```
auth/index.js        credentials, the signed session cookie, token checks
content/
  defaults.js        the shipped content, assembled from data/
  schema.js          the one description of every section and its fields
  store.js           read · merge · atomic write · backup
  validate.js        coercion, validation, uniqueness
data/                seed content: site.js and the long-form case studies
services/
  auth.js            sign-in, with a per-address throttle
  content.js         every read and write the API offers
  media.js           uploads and the media library
storage/
  portfolio.json     the saved edits — this is the database
  backups/           the last 20 snapshots, written before each save
errors.js            HttpError and its shorthands
```

## The store

`storage/portfolio.json` holds only what has been edited. Anything absent falls
back to `data/site.js`, so deleting the file costs you the edits and nothing
else. Writes are atomic (temp file, then rename) and serialised in-process, and
each one snapshots the previous document into `storage/backups/`.

The path defaults to `../backend/storage` relative to the working directory,
which is `frontend/` when you run the app. Set `CONTENT_DIR` to an absolute
path to put it anywhere else — on a server that is usually a persistent volume.

## Using it from somewhere else

The services are ordinary ES modules, so another runner — a CLI, a cron job, a
different HTTP server — can call them directly:

```js
import { addItem, readAll } from "../backend/services/content";

const { content } = await readAll();
await addItem("projects", { id: "new", name: "New", desc: "…" });
```
