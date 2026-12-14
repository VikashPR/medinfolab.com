# MInDH Laboratory Frontend

A focused Next.js frontend for the MInDH Laboratory public website.

## Development

```bash
npm install
npm run dev
```

## Structure

- `src/app`: public routes and SEO metadata
- `src/components`: shared navigation, footer, and section primitives
- `src/lib/content.ts`: public content types and queries
- `src/lib/firestore.ts`: public Firestore reads

## Contact enquiries

The public lab address is defined in `src/lib/contact.ts`. The form and the homepage organisation metadata use the same address.

Without a configured sender, **Open email draft** fills in the visitor’s email app. The visitor must send the draft. The address is also visible for people who use webmail.

To enable **Submit enquiry**, configure both server-side environment variables in the deployment and redeploy.

- `RESEND_API_KEY` holds a sending key for the lab’s Resend account.
- `CONTACT_FROM` holds a sender address on a [verified sending domain](https://resend.com/docs/dashboard/domains/introduction).

Keep both values out of client-side configuration. The server sends plain text to the fixed lab inbox and uses the visitor’s email as Reply-To. Enquiries go through the email provider without creating a Firestore document. The form confirms provider acceptance and preserves the draft on failure. Check provider delivery events for bounces.

The endpoint validates input, limits request size, and uses a honeypot and [idempotency keys](https://resend.com/docs/dashboard/emails/idempotency-keys) for retries. The in-memory throttle is per server instance. Configure a rate limit for `POST /api/contact` at the hosting edge for protection across instances.

## Research and publications

Each research topic in `src/lib/research.ts` references a publication ID. Select a record with a DOI URL to show its title, authors and year in the directory. The topic remains visible if the record is unavailable. Entries use the first-page image in `thumbnailUrl` when available. Otherwise, the site generates a paper-style thumbnail from the title, year and venue or patent label.
