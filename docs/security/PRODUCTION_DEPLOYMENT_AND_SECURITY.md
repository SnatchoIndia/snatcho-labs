# Snatcho Labs — Production Deployment, CloudFront SPA Routing & Security Checklist

> **Important:** No production AWS, Cloudflare, DNS, or Resend changes have been executed automatically. Apply the steps below only upon explicit deployment approval.

---

## 1. Resolving AWS S3 + CloudFront HTTP 403 on Direct Sub-Route Visits

Currently, direct visits or browser refreshes on `/services`, `/approach`, `/work`, `/about`, `/contact`, `/privacy`, or `/terms` return AWS S3 `403 AccessDenied` XML because those keys do not exist as physical files in S3.

**Do NOT map all 403/404 responses blindly to `/index.html`**, as that causes missing `.png`, `.js`, `.css`, `.xml`, or `.txt` files to return HTML with HTTP `200`.

### Recommended Resolution: CloudFront Viewer-Request Function
Attach a lightweight CloudFront Function to the `viewer-request` event of the default S3 behavior:

```javascript
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // Serve physical assets, sitemaps, manifests, and API paths untouched
  if (uri.includes('.') || uri.startsWith('/api/')) {
    return request;
  }

  // Rewrite extensionless SPA routes to /index.html while preserving original URL in browser
  if (uri !== '/') {
    request.uri = '/index.html';
  }
  return request;
}
```

- Unknown extensionless paths (e.g., `/nonexistent`) will serve `/index.html` and render Snatcho Labs' React `<NotFoundPage />` cleanly.
- Missing physical files (e.g., `/assets/missing.png` or `/unknown.js`) will still return a genuine HTTP `403`/`404` instead of `text/html`.

---

## 2. Recommended HTTP Security Response Headers (CloudFront / Cloudflare)

Configure a **CloudFront Response Headers Policy** (or Cloudflare Transform Rule) on `https://labs.snatchoindia.com`:

- `Strict-Transport-Security`: `max-age=31536000; includeSubDomains; preload` *(enable only after verifying all `labs.snatchoindia.com` subdomains support HTTPS)*
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=()`
- `X-Frame-Options`: `DENY`
- `Content-Security-Policy`:
  ```text
  default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
  ```
  *(Start in `Content-Security-Policy-Report-Only` first to verify compatibility with Cloudflare's injected RUM/challenge scripts before enforcing.)*

---

## 3. Cache-Control Strategy

- `/index.html`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/site.webmanifest`: `Cache-Control: public, max-age=300, must-revalidate`
- Hashed Vite bundles (`/assets/*.js`, `/assets/*.css`, `/assets/*.woff2`): `Cache-Control: public, max-age=31536000, immutable`

---

## 4. Cloudflare Worker & Resend Activation (`POST /api/contact`)

1. Revoke the previously exposed Resend API key in the Resend dashboard.
2. Verify the sending domain (`labs.snatchoindia.com` or `snatchoindia.com`) in Resend by adding the required SPF/DKIM/DMARC DNS records in Cloudflare.
3. Copy `workers/wrangler.toml.example` to `workers/wrangler.toml`, attach either a Cloudflare `ratelimit` binding (`CONTACT_RATE_LIMITER`) or KV namespace (`RATE_LIMIT_KV`), and enable the route `labs.snatchoindia.com/api/contact`.
4. Set the new rotated secret via Wrangler CLI (never commit it):
   ```bash
   npx wrangler secret put RESEND_API_KEY
   ```
5. Deploy the Worker (`npx wrangler deploy`) and verify `POST /api/contact` returns HTTP `200`, delivers the internal email to `labs@snatchoindia.com`, and sends the customer acknowledgement.

---

## 5. Pre-Deployment Build Checklist

- [ ] `npm run lint` passes with 0 errors and 0 warnings
- [ ] `npm test` (`workers/contact-worker.test.mjs`) passes 100%
- [ ] `npm audit` reports 0 high/critical vulnerabilities
- [ ] `npm run build` succeeds and `dist/` contains `sitemap.xml`, `robots.txt`, `llms.txt`, `og-image.png`, `favicon.svg`, `assets/snatcho-labs-white.png`, `assets/snatcho-labs-dark.png`, and `.woff2` fonts
- [ ] Legal counsel has reviewed `/privacy` and `/terms` and confirmed registered entity details
- [ ] CloudFront invalidation (`/*`) executed after S3 sync

---

## 6. Post-Quantum TLS & Dev Dependency Advisory Notes

- **TLS Termination & Hybrid Post-Quantum Readiness (NIST FIPS 203 / IETF RFC 10024):** Public HTTPS for `https://labs.snatchoindia.com` terminates at **Cloudflare Edge** and **AWS CloudFront**—never in application JavaScript. Do not install frontend ML-KEM libraries. When configuring production edge TLS policies:
  - Enable TLS 1.3 and verify platform support for standardized hybrid post-quantum key exchange (`X25519MLKEM768`) on Cloudflare SSL/TLS Edge Certificates and CloudFront Security Policies before enabling.
- **Accepted Dev-Only Dependency Advisory:** `npm audit` currently reports 5 moderate advisories tied exclusively to transitive `glob <=14.0.5` inside devDependency `eslint@8.57.1` (requiring a breaking `eslint@10` upgrade to clear). Production runtime dependencies (`dependencies`) have **0 vulnerabilities**, and `eslint` never ships to client bundles or Cloudflare Workers. Schedule a planned ESLint v9/v10 flat-config migration separately when appropriate.
