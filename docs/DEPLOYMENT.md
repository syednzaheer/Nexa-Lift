# Deployment

## Runtime

Use Node.js 20.9 or later and the committed pnpm lockfile. Install with `pnpm install --frozen-lockfile`, build with `pnpm build`, then run the Node.js server with `pnpm start`.

## Environment

Configure these as server-only deployment secrets:

- `ENQUIRY_DELIVERY_URL` and `ENQUIRY_DELIVERY_TOKEN` for general business enquiries.
- `SUPPORT_DELIVERY_URL` and `SUPPORT_DELIVERY_TOKEN` for support requests, feedback and complaints.

Each receiver must accept a JSON POST authenticated with a bearer token and return a successful HTTP status only after it has accepted the message. Enquiry fields are `name`, `email`, `company`, `stage`, `area`, `message`. Support fields are `kind`, `name`, `email`, `company`, `type`, `project`, `message`. The application has no fallback storage; an unset or unavailable receiver causes a visible failure response.

Never prefix these secrets with `NEXT_PUBLIC_`. Configure a public deployment URL by replacing `nexalift.example` in `src/app/layout.tsx`, `src/app/robots.ts` and `src/app/sitemap.ts`.

## Launch steps

1. Connect and verify production private receivers and secret values.
2. Set trusted proxy and shared rate limiting at the hosting edge.
3. Verify the public domain, TLS certificates, HSTS and security headers.
4. Supply approved company details, contact channels, legal copy, and any permitted portfolio, relationship or testimonial records.
5. Confirm the site's privacy practices and data retention with qualified review.
6. Run `pnpm lint` and `pnpm build` against the deployment configuration before promoting it.
