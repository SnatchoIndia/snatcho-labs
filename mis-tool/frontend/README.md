# MIS Tool — Frontend Architecture Note

The interactive **MIS Tool** frontend is **intentionally integrated** inside `/website/` rather than duplicated as a second standalone React application:

- Interactive upload / map / preview / download wizard: `../../website/src/components/mis/MisGeneratorWidget.jsx` (+ `.css`)
- Product landing page (`/products/analytics`): `../../website/src/pages/AnalyticsProductPage.jsx` (+ `.css`)

## Why Kept Integrated (Not Duplicated)
- Shares the exact Snatcho Labs emerald/deep-teal design system, header/footer navigation, typography, and accessibility primitives.
- Deploys as one fast static bundle on Cloudflare Pages (`npm run build` in `/website`), zero extra hosting or CORS domains for the UI.
- Communicates with `/mis-tool/backend/` via `VITE_MIS_API_BASE_URL` (no iframe, no login, no API key required from visitors).

## When to Split Later
Split into a dedicated standalone app in `/mis-tool/frontend/` only if MIS Tool later adds user accounts, persistent dashboards, or a separate product domain (`mis.snatchoindia.com`) with independent release cadence.
