# Security notes

## Implemented

- Enquiry and support data is never exposed to client-side provider credentials.
- Both endpoints validate expected form fields, constrain string lengths, cap streamed request bodies at 16 KB and return generic delivery errors.
- Browser-origin checks, honeypot inputs and process-local per-IP request limits reduce common abuse.
- HTTPS is required for external delivery endpoints; provider tokens are sent only in server-side authorization headers.
- Standard security headers include content-type sniffing protection, frame protection, referrer policy, feature policy and production HSTS.
- The site does not accept uploads, account credentials, payment information or customer logins.

## Required before production

- Configure trusted reverse-proxy headers and add a shared edge or distributed rate limiter. The current in-memory limiter is per process and is not sufficient as the only production abuse control.
- Restrict and monitor the private receiver; store tokens in the host's secret manager and rotate them as needed.
- Confirm the receiver's authentication, data retention, deletion, backup, access and failure behavior.
- Enable HTTPS for the public domain and all subdomains before deploying the production HSTS header.
- Review dependencies and hosting logs, monitoring and incident procedures.
- Finalize the actual privacy policy and complaint/support handling process before accepting personal information.
