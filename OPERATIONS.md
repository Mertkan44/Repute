# RÉPUTÉ

The English homepage lives at `/` and the French homepage at `/fr`. Each project in
`lib/featured-work.ts` produces a page in both languages, plus sitemap entries.
Set the canonical origin in `lib/paths.ts` when changing domains.

## Enquiries

Production saves one JSON record per confirmed enquiry in the **private** Vercel
Blob store `repute-enquiries`, under `enquiries/`. In Vercel, open the Repute
project, select Storage and open the store. Sort by upload time and open or download
the relevant record. Reply using the email address in that record. No outbound email
is sent automatically. Restrict access to the team handling enquiries.

The server needs the connected store's `BLOB_READ_WRITE_TOKEN` or Blob OIDC
configuration. Never expose a token to the client. Development and CI do not use
production data. Without storage the form reports an error and offers the agency email.
The API validates inputs, limits request size, and has a per-instance burst limit.
For high-volume traffic, add a shared limit at the edge.

## Measurements

Filter Vercel runtime logs by `project_view`, `form_start` and `enquiry_saved`.
The first two measure visits and interactions. The last is logged after a successful
write. No form fields go into these events. Counts are events, not unique visitors.
Log retention depends on the Vercel plan. For confirmed enquiry totals use the private store.

## Release checks

Run `npm ci`, `npm run lint`, `npm run build`, `npm run typecheck`,
`npx playwright install chromium --only-shell` and `npm test`.
The browser tests intercept successful form submissions. Set `TEST_URL` to an
existing server to run the same checks against it. The default uses port 3194.
