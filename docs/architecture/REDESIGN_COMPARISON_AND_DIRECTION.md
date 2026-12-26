# Snatcho Labs — Original Baseline (`4b40603`) vs. Phase E–J (`175bd76`) Comparison & Redesign Direction

**Branch:** `redesign/commercial-clarity` (branched cleanly from `master` at `175bd76`)  
**Design Principle:** **Approachable technology. Serious engineering.**

---

## 1. Why the Current Site (`175bd76`) Felt Overly Complex

Inspecting the live Phase E–J build reveals five UX and commercial communication issues:
1. **Intimidating Above-the-Fold Experience:** The homepage opens on full-bleed Obsidian (`#020909`) with heavy systems-engineering language (*"Software architecture and product execution, built to scale"*) paired with a dense dark code-style topology box (`SYSTEM_TOPOLOGY // INTERACTIVE`). Non-technical founders and business owners have to decode engineering abstractions before seeing plain-English help or costs.
2. **Developer-Portal Chrome:** Uppercase monospace labels (`TRACK_01 // STARTUPS & FOUNDERS`, `CAP_01 // SPECIFICATION`, `PHASE_01`, `ARCH_DEMO // 01`) appear across almost every card and heading, making Snatcho Labs feel like an API manual instead of an approachable business technology partner.
3. **Missing Original Commercial Offers & Pricing:** The baseline site clearly explained **Founder Program** monthly/yearly plans (`₹999`, `₹2,499`, `₹4,999`) and **Enterprise Solutions** starting project/retainer ranges (`₹15,000+` websites, `₹30,000+` dashboards, `₹40,000+` ERPs, `₹15,000+` chatbots/AI, `₹15,000+/mo` CTO, `₹3,000+/yr` hosting). Removing all pricing created commercial ambiguity.
4. **Lost Plain-English Customer Pathways:** Visitors come with concrete goals (*"I need a website"*, *"I want to build an app or software"*, *"I want to automate my business"*, *"I need a custom system"*). Routing everyone immediately to `"Start a Technical Scoping Call"` added cognitive friction.
5. **Underutilized Light Editorial Space:** Heavy dark bands dominated key conversion surfaces instead of balancing crisp architectural paper (`#FFFFFF`, `#F6F8F7`), subtle warm/sage neutrals, and strategic Deep Teal / Emerald accents.

---

## 2. Original (`4b40603`) vs. Current (`175bd76`) Content & Pricing Comparison

| Element | Original Baseline (`4b40603`) | Phase E–J Build (`175bd76`) | Disposition in Redesign (`redesign/commercial-clarity`) |
| --- | --- | --- | --- |
| **Brand Positioning** | *"Your Startup's Tech Team Without Hiring One — We help founders and businesses design, build and scale technology — from idea to infrastructure. From websites and ERPs to AI automation and CTO guidance."* | *"Software architecture and product execution, built to scale."* | **Combine cleanly:** Lead in plain, welcoming language covering both business websites/software and startup tech execution; offer deep technical specs cleanly one click deeper. |
| **Hero Unverified Stats** | `MVP Development: 2 wks`, `Cost Savings: ~80%`, `Launches: 10+`, `First 10 startups only`, `25 startups / 5 enterprise monthly` | Removed | **Keep removed / Flagged for owner review.** Replace unverified metrics with truthful interactive previews (Idea-to-Website / Workflow automation visual + factual guarantees: no lock-in, free 20-min requirement consultation). |
| **Audience Coverage (`WhoWeWorkWith`)** | 6 concrete groups: Founders & Startups, Professional Firms (CA, Law, Finance), Businesses (Retail, Logistics, D2C, Manufacturing), Growth Companies, Partners & Agencies, Organisations | Collapsed into 2 generic tracks | **Restore & elevate** concrete business types so SMEs, CAs, retail/D2C, and founders immediately recognize themselves. |
| **Service Categories** | 7 clear offerings: Startup Tech Infrastructure, Websites & Web Apps, Custom Software, ERP & White-Label Systems, AI & Automation, Hosting & Infrastructure, CTO as a Service | 6 abstract capability specs (`CAP_01–06`) | **Restore plain-English 6–7 capabilities** with progressive disclosure: approachable problem/example/starting price first, downloadable/expandable technical specs & architecture tab for technical evaluators. |
| **Founder Program Pricing** | **Basic Plan:** ₹999/mo (₹10,000/yr) · **Standard Plan:** ₹2,499/mo (₹25,000/yr) · **Premium Plan:** ₹4,999/mo (₹50,000/yr) | Removed completely | **Restore verbatim plan names, monthly/annual prices & core deliverables** with clear separation of what is included (guidance, setup, support, 3–5 page site on Basic, payment gateway/assistant/chatbot per tier) vs. excluded (custom product/ERP builds, third-party hosting/API bills). Flag plan-specific extra-service discounts (`20%`/`35%`) & intake caps for owner confirmation. |
| **Enterprise & Custom Solutions Pricing** | Websites (`₹15k`/`₹35k`/`₹80k+`), Dashboards (`₹30k`/`₹75k`/`₹1L+`), ERP & White-Label (`₹40k`/`₹90k`/`₹2L+`), AI & Automation (`₹15k`/`₹40k`/`₹1.5L+`), Enterprise CTO (`₹15k`/`₹40k`/`₹1L+/mo`), Hosting & Maintenance (`₹3k`/`₹5k+/yr`) | Removed completely | **Restore transparent starting price guide** with interactive category tabs, explicit Billing Type badges (*One-Time Build* vs. *Monthly Retainer* vs. *Annual Plan*), scope exclusions, and `"Custom Quote"` CTA. |
| **Contact & Legal Hygiene** | Email: `snatcholabs@snatchoindia.com`, Footer: `© 2026 Snatcho`, `PrivacyPolicy` & `TermsAndConditions` contained `snatchoindia.com` consumer shopping text ("SNAIA") | Email: `labs@snatchoindia.com`, Client Worker `/api/contact`, clean B2B Legal Drafts | **Keep** `labs@snatchoindia.com`, Cloudflare Worker `/api/contact`, and strict Snatcho Labs vs. Snatcho consumer brand separation (do NOT re-import shopping/SNAIA text). |
| **FAQs & Guarantees** | 4 categorized tabs (*General*, *Founder Program*, *Enterprise Services*, *Pricing & Process*); free 20-min consultation; NDAs signed; cancel anytime; no lock-in | 6 uncategorized technical FAQs | **Restore categorized interactive FAQ tabs** + add plain commercial FAQs covering pricing types, maintenance, IP ownership, and process. |

### Items Flagged Explicitly for Owner Confirmation
- **Founder Program terms preserved verbatim from `4b40603`:** *"Pay 1st then avail"*, *"Webpage navigate assistant"*, *"20% discount on extra services"* (Standard), *"35% discount on extra services"* (Premium), *"Preference in new tech launch"* (Premium), and prior urgency copy (`First 10 startups only`, `25 startups / 5 enterprise monthly`). The intake caps and blanket `10+ launches` / `~80% cost savings` claims remain omitted per honesty rules; plan deliverables above are restored transparently with billing distinctions so you can confirm or adjust them cleanly.
- **Public Contact Email:** Kept standardized as `labs@snatchoindia.com` (changed from legacy `snatcholabs@snatchoindia.com` in `4b40603`).

---

## 3. Revised Visual Direction & Homepage Hierarchy

**Palette Shift (Balanced Light Editorial Canvas + Signature Emerald/Teal):**
- Hero transitions from intimidating obsidian black to a **crisp Light Editorial Hero (`#FFFFFF` -> subtle `#F3F8F6` tint)** anchored by Snatcho Labs Deep Teal (`#071717`) typography and Vivid Emerald (`#00D99F` / `#047857`) interactive states, keeping Deep Teal / Obsidian bands strictly intentional (e.g., Process showcase & Final CTA band) instead of dark-wall fatigue.
- Minimize uppercase monospace badges (`//`, `CAP_01`) so headlines read naturally in Manrope Variable, using monospace only for transparent pricing figures (`tabular-nums`), reading times, and subtle optional technical drawers.

**New Homepage Section Flow (6 Clear Visitor Steps):**
1. **Approachable Hero + Live Visual Transformation:** Plain-language headline (*"Your technology partner—from first website to custom software."*) + clear CTA pair (*"Book Free 20-Min Consultation"*, *"View Transparent Pricing"*) + an animated **"Idea to Launch" interactive product card** previewing real business milestones (`Website`, `Custom App`, `AI & Automation`, `Business Systems`).
2. **"What Do You Need?" Interactive Goal Router (5 Customer Pathways):**
   - *I need a website* -> `/services#web-saas` + Website pricing preview
   - *I want to build an app or SaaS product* -> `/services#product-engineering` + Startup Founder track
   - *I want to automate repetitive work* -> `/services#ai-automation` + Before/After workflow animation
   - *I need a CRM, ERP, or internal portal* -> `/services#enterprise-systems` + Enterprise pricing preview
   - *I need senior technical guidance* -> `/services#fractional-cto` + Founder Program CTA
3. **Interactive Before vs. After Showcase (Purposeful Animation):** Visual comparison showing *"Manual Spreadsheets & Disconnected Tools"* transforming into *"Unified System & Automated Workflows"* alongside plain-English outcomes.
4. **Transparent Pricing Preview (Interactive Two-Track Switcher):** Toggle clearly between **Founder Program (Monthly / Annual Subscriptions)** and **Business & Enterprise Solutions (One-Time Builds & Retainers)** with full breakdown cards and link to `/pricing`.
5. **Who We Help & How We Work:** Original 6 customer profiles + 4-step consultation-to-launch cadence + Trust pillars + **Snatcho Labs Insights** 3-card preview.
6. **Categorized FAQs + Welcoming Consultation CTA.**

---

## 4. Site Navigation & Route Architecture

- **Top Nav (5 concise links + primary CTA):** `Services` (`/services`), `Pricing` (`/pricing`), `Insights` (`/insights`), `Work & Approach` (`/approach` or `/work`), `About` (`/about`), CTA: `Book Consultation` (`/contact`)
- **All Active Routes:** `/`, `/services`, `/pricing`, `/approach`, `/work`, `/insights`, `/insights/:slug`, `/about`, `/contact`, `/privacy`, `/terms`, `*` (404)

---

## 5. Snatcho Labs Insights — Content & SEO/AEO/GEO Architecture

- **Routes:** `/insights` (searchable category index covering 6 categories) and `/insights/:slug` (long-form reader with sticky Table of Contents, breadcrumbs, plain-English callouts, service CTAs, dynamic sitemap inclusion, and `Article` + `BreadcrumbList` JSON-LD).
- **Content Categories (6):** Business Technology, Web Development & Software, AI & Business Automation, Startup & Product Engineering, Enterprise Systems, Technology Explained.
- **Publish 3 Thoroughly Developed Cornerstone Articles at Launch (Markdown-compatible static content store easily extended with one Markdown file or entry):**
  1. **How Much Does It Cost to Build a Business Website in India?** (*Web Development & Software* — honest tier breakdown from starter sites to custom apps, recurring vs one-time costs, hidden agency fees, checklist).
  2. **Website vs Web Application: What Does Your Business Actually Need?** (*Business Technology* — static presence vs interactive portals/SaaS, cost/maintenance trade-offs, worked examples).
  3. **7 Business Processes You Can Automate Without Hiring More Staff** (*AI & Business Automation* — lead capture, WhatsApp updates, invoice/Tally sync, onboarding, support triage, approvals, reporting — with manual vs automated breakdowns).
- **Prioritized Editorial Backlog (7 queued topics in `/docs/INSIGHTS_EDITORIAL_PLAN.md` + visible roadmap/schema):**
  4. What Is an ERP System, and When Does a Business Need One?
  5. Why Your Business Might Have Outgrown Spreadsheets
  6. How to Turn a Business Idea into a Working MVP
  7. AI Automation for Small Businesses: Practical Use Cases
  8. Custom Software vs Ready-Made Software: Which Is Better?
  9. How Much Does It Cost to Build an App in India?
  10. What Should You Look for Before Hiring a Software Development Company?
- **Measurement Framework:** Track Search Console impressions, clicks, CTR, average position, indexation status, query alignment against the 30-question benchmark, `/contact` consultation attribution, and periodic manual checks on AI search engines — without promising guaranteed rankings.
