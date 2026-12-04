# NexaLift

Public marketing website built with Next.js App Router, React, TypeScript and custom CSS. The design uses the supplied logo and a lightweight CSS illustration for the business engine; it does not require WebGL.

## Run locally

1. Install Node.js and pnpm.
2. Run `pnpm install`.
3. Copy `.env.example` to `.env.local` and configure an approved private enquiry receiver before accepting real enquiries.
4. Run `pnpm dev` and open `http://localhost:3000`.

## Enquiry delivery

The business and support forms validate input in the browser and on the server, apply a honeypot, check request origin, limit body size and apply a basic per-process rate limit. They forward the minimum form data to separate private receivers using server-side bearer tokens. Delivery values are intentionally unset. Until receivers are configured, submissions return a visible error and are not stored. The in-memory limiter is suitable only as a basic fallback; configure a shared rate limiter at the edge or a distributed store before production. Do not send sensitive personal or financial information through these forms.

## Publication checklist

- Replace the `.example` canonical domain in layout metadata, `robots.ts` and `sitemap.ts`.
- Configure the private enquiry and support receivers and validate their authorization and retention behavior.
- Supply verified company relationships, testimonials, work, event records, contact details and social links before publishing those claims.
- Complete the legal pages with the correct entity, jurisdiction and actual data practices; obtain qualified review.
- Configure privacy and consent behavior for any analytics or cookies added later.
- Review the service scope and delivery model for factual accuracy.

## Routes

Homepage, about, services and service details, start, business support, scale, how we work, who we help, industries, our work, events, insights, FAQs, contact, customer support pathways, careers and draft legal pages are routed through a shared content template. Unknown paths use the custom not-found page.

## Current limitations

No database, CMS, verified business contact destination, transactional email integration, distributed rate limiter, analytics provider, verified portfolio content or approved legal copy has been supplied. Public client, event, testimonial and numerical impact claims are therefore omitted. Legal pages are explicitly drafts.

See [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md) and [deployment](docs/DEPLOYMENT.md) for implementation details and launch requirements.
