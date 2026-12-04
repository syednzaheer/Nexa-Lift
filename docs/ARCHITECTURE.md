# Architecture

## Application

- Next.js 16 App Router with React and TypeScript.
- Static homepage and metadata endpoints; the marketing routes use a shared server-rendered content template.
- Shared navigation, footer, and CSS design system live in `src/components` and `src/app/globals.css`.
- Homepage capability content is colocated with its presentation until an editorial CMS is warranted.
- The hero business engine and impact ticker use CSS; the site does not require a WebGL runtime.

## Enquiry boundary

The browser posts validated forms to server-only route handlers. Business enquiries and existing-customer support use separate handlers, secrets and destinations. The handlers validate field lengths and formats, reject cross-origin browser posts, cap request bodies, use a honeypot, apply a basic process-local rate limit and forward only the necessary data to a private HTTPS receiver. No customer data is stored by this website. The handlers return a success response only after the private receiver confirms the request.

No database or CMS is configured. Add one only when the owner confirms retention, access, deletion, backup and privacy requirements. The homepage hides the relationship showcase while its verified data source is empty. Customer results, testimonials, events and numerical metrics are not invented.

## Content status

Legal routes are drafts, marked noindex and excluded from the sitemap. Verify the company entity, jurisdiction, data practices and legal copy before publication. Replace the example domain used by metadata, robots and sitemap before deployment.
