# Snatcho Labs — SEO, AEO & GEO Buyer-Intent Discoverability Benchmark

**Measurement Date:** `2026-11-30`  
**Target Domain:** `https://labs.snatchoindia.com`  
**Measurement Method:** 30 controlled buyer-intent and brand queries executed via Google Search Grounding (`search_web`) during transformation verification.  
**Important Measurement Limitation:** Automated probes used Google-grounded `search_web` summaries (which surface top grounded reference domains behind redirect URLs rather than exact ordinal SERP ranks 1–100 or separate native UI runs of ChatGPT / Perplexity / Claude). Separate live Search Console, Bing Webmaster Tools, and AI-assistant re-tests are required **after** production deployment, CloudFront SPA routing repair (`403` -> `index.html`), and sitemap submission.

---

## Executive Baseline Summary

| Metric | Measured Baseline (`2026-11-30`) | Target Post-Deployment Benchmark |
| --- | --- | --- |
| Branded & Domain Queries (`Q01–Q03`, `Q30`) | **0 / 4** (`labs.snatchoindia.com` absent / not indexed) | **4 / 4** indexed with clean Snatcho Labs B2B framing |
| Non-Branded Buyer-Intent Queries (`Q04–Q29`) | **0 / 26** present | Indexed category visibility & factual AI citation |
| **Total Baseline Score** | **0 / 30 (0%)** | Re-score at Day 14, Day 30, and Day 90 post-deploy |

### Three Strategic Risks Uncovered by Live Probes
1. **Zero Subdomain Indexing (`Q01`):** `site:labs.snatchoindia.com` returned no indexed URLs. Subpaths previously hit AWS S3/CloudFront `403` errors, and no `sitemap.xml` / `robots.txt` / per-route metadata existed.
2. **External Brand Collision (`Q02`):** Querying `"Snatcho Labs" custom software engineering` returned **Snatch Labs** (`snatchlabs.co`), an unrelated product agency. Explicit `Organization` / `ProfessionalService` schema, canonical URLs, and `/llms.txt` are required to disambiguate `Snatcho Labs`.
3. **Parent-Domain Conflation & Reputation Noise (`Q03`, `Q30`):** Queries mentioning `snatchoindia.com` surfaced consumer e-commerce / startup profile entries (`falconebiz.com`, `himalayas.app`, `setustartupschool.com`, `peerlist.io`, `theorg.com`) and automated low-trust flags (`scamadviser.com`). Strict B2B copy separation on `labs.snatchoindia.com`, clean security headers, verified Search Console ownership, and transparent contact identity (`labs@snatchoindia.com`) directly counter this noise.

---

## Full 30-Question Benchmark Matrix (`2026-11-30`)

| # | Category | Exact Query Probed | Snatcho Labs Presence | Observed Top / Grounded Sources | Target Landing Route Implemented |
| --- | --- | --- | --- | --- | --- |
| Q01 | Domain Indexing | `site:labs.snatchoindia.com` | **Absent** (0 results) | None | `/` + `sitemap.xml` |
| Q02 | Brand Disambiguation | `"Snatcho Labs" custom software engineering OR labs.snatchoindia.com` | **Absent** (brand collision) | `snatchlabs.co` | `/`, `/about`, `llms.txt` |
| Q03 | Domain & Entity Lookup | `"Snatcho Labs" "labs.snatchoindia.com"` | **Absent** (`labs.` missing; parent domain cited) | `falconebiz.com`, `scamadviser.com` | `/about`, `/privacy`, `/terms` |
| Q04 | Software Development | `custom software development partner for startups and enterprises India` | **Absent** | `sumedhasoftech.com`, `elitemindz.co`, `minditsystems.com`, `orangemantra.com`, `itcompanies.net`, `webanixsolutions.com`, `softovate.com`, `miracify.com` | `/services#custom-software` |
| Q05 | Startup Product Engineering | `end-to-end product engineering partner for startup founders India` | **Absent** | `bytestechnolab.com`, `cyntexa.com`, `velotio.com`, `rishabhsoft.com`, `suntecindia.com`, `brainguru.in`, `arixent.com` | `/`, `/services#custom-software` |
| Q06 | Web Applications | `enterprise custom web application development company India` | **Absent** | `enaviya.com`, `codemindstudio.com`, `gilzor.com`, `railscarma.com`, `elitemindz.co`, `hiredeveloper.dev` | `/services#web-saas` |
| Q07 | Business Websites | `high-converting B2B corporate website development company India` | **Absent** | `flowtrix.co`, `thethunderclap.com`, `hypergrow.in`, `gilzor.com`, `digisoftsolution.com`, `shubhdigi.in`, `parashifttech.com` | `/services#web-saas` |
| Q08 | SaaS Products | `multi-tenant SaaS product engineering partner India` | **Absent** | `axorainfotech.com`, `nabutechnologies.in`, `brihatinfotech.com`, `synctrix.in`, `lnpinfotech.com`, `dhimanrishav.co.in` | `/services#web-saas`, `/work` |
| Q09 | Startup MVP (Regional) | `MVP development for funded startups Navi Mumbai Mumbai` | **Absent** | `thecontrast.in`, `acceron.in`, `glyte.tech`, `nimapinfotech.com`, `overandalltech.com`, `softlabsgroup.com`, `techsphere.co.in` | `/services`, `/approach`, `/contact` |
| Q10 | Internal Business Systems | `build internal operations portal for growing business India` | **Absent** | `rhinonlabs.com`, `erpgroup.in`, `neyven.com`, `frontbits.com`, `neome.ai`, `bitrix24.com` | `/services#enterprise-erp`, `/work` |
| Q11 | CRM & ERP Systems | `bespoke CRM and ERP software development for SMEs India` | **Absent** | `webblazes.com`, `arobit.com`, `webzynix.com`, `narayanatechnologies.com`, `jrsdynamics.com` | `/services#enterprise-erp` |
| Q12 | Enterprise Integrations | `enterprise API middleware and legacy system integration India` | **Absent** | `hexaware.com`, `softlabsgroup.com`, `hcltech.com`, `varseno.com`, `trustgrid.ai`, `boomi.com`, `softwareexpertsindia.com` | `/services#enterprise-erp`, `/work` |
| Q13 | AI Solutions | `practical AI workflow automation company for businesses India` | **Absent** | `brainstreamtechnolabs.com`, `levitation.in`, `finifi.io`, `hexagondigital.in`, `quensultingai.com`, `upbusinessco.com` | `/services#ai-automation` |
| Q14 | Enterprise AI / RAG | `RAG knowledge base and enterprise AI integration partner India` | **Absent** | `craxinno.com`, `fixnhour.com`, `abinschandran.in`, `vitabletech.in`, `sjain.io`, `techlapse.co.in`, `redback.in` | `/services#ai-automation`, `/work` |
| Q15 | Technical Consulting | `fractional CTO and software architecture advisory services India` | **Absent** | `harvindersingh.in`, `sarveshmrao.in`, `startupbricks.in`, `aakashx.com`, `fractionalcto.in`, `stack18.com`, `omegamatrix.in` | `/services#consulting-cto`, `/approach` |
| Q16 | Pricing & Engagement Comparison | `how to evaluate custom software engineering partner vs agency pricing India` | **Absent** | `jspanther.com`, `aveosoftware.ca` | `/approach`, `/contact` |
| Q17 | SaaS Cloud Architecture | `B2B SaaS architecture cloud engineering consultancy India` | **Absent** | `dharmatechsolutions.com`, `aartitech.in`, `avertech.in`, `synctrix.in`, `vinexainfotech.com`, `tenlyr.com`, `opstree.com` | `/services#cloud-devops`, `/approach` |
| Q18 | WhatsApp & Conversational AI | `AI chatbot and WhatsApp Business API automation for SMEs India` | **Absent** | `proeffico.ai`, `smoothai.in`, `litspark.solutions`, `wa.expert`, `quickreply.ai`, `aisensy.com`, `helo.ai` | `/services#ai-automation` |
| Q19 | GST / Tally / PG Integrations | `third party payment gateway GST Tally CRM integration India` | **Absent** | `tally-integration.in`, `sensesemi.in`, `acemagick.com`, `perimattic.com`, `precisiontech.in`, `welfareinfotech.com` | `/services#enterprise-erp` |
| Q20 | ERP Modernization | `custom ERP migration and legacy modernization services India` | **Absent** | `gilzor.com`, `essindia.com`, `webvibez.com`, `saasworx.ai`, `suntecindia.com`, `masterofcode.com`, `solguruz.com` | `/services#enterprise-erp`, `/work` |
| Q21 | Cloud / Serverless Stack | `AWS serverless React web application architecture engineering India` | **Absent** | `serverless.com`, `dev.to`, `bebetterdeveloper.com` | `/services#cloud-devops`, `/work` |
| Q22 | Engagement Model Comparison | `fixed scope discovery sprint vs dedicated engineering team software partner` | **Absent** | `cloudtechnopix.com`, `amt.in`, `agileseekers.com`, `capicua.com`, `innovquant.com`, `fullstack.com`, `blackthorn-vision.com` | `/approach`, `/services` |
| Q23 | Startup Technical Partner | `outsourced technical cofounder and MVP development partner India` | **Absent** | `digitalreference.co`, `fallrise.in`, `startupbricks.in`, `harshitcreates.in`, `arc.dev`, `thevirtualcto.in`, `solveease.in` | `/services#consulting-cto`, `/about` |
| Q24 | Workflow Orchestration / BPA | `business process automation and n8n workflow consulting India` | **Absent** | `axdox.in`, `kraviona.com`, `techarion.com`, `pragnakalp.com`, `infyom.com`, `aiindia.ai`, `sync2web.com` | `/services#ai-automation`, `/work` |
| Q25 | Data Pipelines & Middleware | `multi-system data pipeline and webhook middleware engineering India` | **Absent** | `renderinfotech.com`, `mavrixtechnologies.org.in`, `catalystlabs.co.in`, `webindia.com`, `renewalytics.in`, `digiwagon.com` | `/services#enterprise-erp`, `/work` |
| Q26 | Architecture & Code Audits | `technical due diligence and codebase audit services for startups India` | **Absent** | `doomple.com`, `zigyflow.in`, `ardura.consulting`, `inkode.co`, `sorainfotech.in`, `esence.io`, `gilzor.com` | `/services#consulting-cto`, `/approach` |
| Q27 | Customer & B2B Portals | `custom customer portal and B2B ordering platform development India` | **Absent** | `mitsify.com`, `cartoonmango.com`, `acmasoft.com`, `deytal.com`, `codiasticsoft.com`, `wbntechnology.in`, `i95dev.com` | `/services#web-saas`, `/work` |
| Q28 | AI Governance & Security | `enterprise AI governance and internal workflow security consulting India` | **Absent** | `photon.com`, `shubgupta.com`, `ngcloudsecurity.com`, `amlegals.in`, `ibm.com`, `bezer.in`, `pwc.in`, `quokkalabs.com` | `/services#ai-automation`, `/approach` |
| Q29 | Technology Partnership | `technology partner for scaling SMEs without hiring in-house engineering team India` | **Absent** | `rapidtechlabs.in`, `sparkouttech.com`, `miracify.com`, `vrinsofts.com`, `fractionalcto.in`, `wisemonk.io` | `/`, `/about`, `/contact` |
| Q30 | Regional Brand Separation | `"snatchoindia.com" OR "Snatcho Labs" Navi Mumbai` | **Absent** (`snatchoindia.com` consumer records surfaced instead) | `falconebiz.com`, `scamadviser.com`, `himalayas.app`, `setustartupschool.com`, `peerlist.io`, `theorg.com` | `/about`, `/`, `/contact` |

---

## Built-In Technical SEO, AEO & GEO Enablers

The following codebase changes are now built and ready to unlock indexation and citation once deployed:
1. **Multi-Page Semantic Information Architecture:** Replaced single-page hashes with dedicated indexable routes (`/`, `/services`, `/approach`, `/work`, `/about`, `/contact`, `/privacy`, `/terms`).
2. **Dynamic Route Metadata (`src/components/seo/PageMeta.jsx`):** Updates `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, Open Graph, Twitter Card, and route-scoped JSON-LD (`Organization`, `ProfessionalService`, `WebSite`, `Service`, `FAQPage`, `AboutPage`, `ContactPage`, `CollectionPage`, `BreadcrumbList`).
3. **Crawler & Answer-Engine Files (`public/`):**
   - `public/robots.txt`: Allows standard search engines (`Googlebot`, `Bingbot`) and AI search retrieval (`OAI-SearchBot`) while disallowing bulk training (`GPTBot`) and private API endpoints (`/api/`).
   - `public/sitemap.xml`: Declares all 8 canonical URLs under `https://labs.snatchoindia.com`.
   - `public/llms.txt`: Plain, factual entity specification cleanly separating Snatcho Labs B2B software engineering from Snatcho consumer platforms, preventing hallucinated capabilities or metrics.
   - `public/og-image.png`: Branded `1200x630` social share preview asset.

---

## Repeatable Post-Deployment Re-Test Protocol

Run after S3/CloudFront SPA routing is repaired and the sitemap is live:
1. Deploy CloudFront Viewer-Request SPA rewrite Function + Response Headers Policy (see `docs/PRODUCTION_DEPLOYMENT_AND_SECURITY.md`) so `/services`, `/approach`, `/work`, `/about`, `/contact` return **HTTP 200** (not 403).
2. Verify `https://labs.snatchoindia.com` in **Google Search Console** and **Bing Webmaster Tools**; submit `https://labs.snatchoindia.com/sitemap.xml`.
3. Confirm in **URL Inspection** that rendered HTML contains route-specific `<title>`, canonical tag, and JSON-LD after JS hydration.
4. Re-run `Q01–Q30` across Google Search Console + live Google, Bing, and ChatGPT Search / Perplexity checks at **Day 14**, **Day 30**, and **Day 90**, recording ordinal rank, snippet accuracy, and zero conflation with `snatchlabs.co` or consumer shopping listings.
