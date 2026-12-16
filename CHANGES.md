# Site-Wide SEO Audit — CHANGES

One entry per commit, added after each numbered item lands.

---

## Phase 0 — Discovery (no code changes)

- Created `PLAN.md` — architecture overview, finding verification, JSON-LD snapshot.
- Created `QUESTIONS.md` — 10 owner-decision items, answers recorded as received.
- Created `CHANGES.md` — this file.

## Phase 1 — Technical Cleanup

- **1.1** `994d7d1` — Removed `<meta name="keywords">` sitewide (layout.tsx global array + buildMetadata output).
- **1.2** `7cf3d9c` — Homepage title + brand suffix exceeds 60 chars; two options added to QUESTIONS.md (Q11).
- **1.3** `dffb144` — Every sitemap entry now has `<lastmod>` from per-entry `updated` or per-content-type git dates.
- **1.4** No change needed — all 11 images on /services/mobile-application-security already have `alt=""` with `aria-hidden="true"` (correct for decorative images adjacent to text labels). 10 are OWASP Mobile icons in `MobileTopTen.tsx`, 1 is a methodology phase image in `MethodologyStepper.tsx`.
- **1.5** `3535f24` — Added `X-Robots-Tag: noindex` header for font files (woff2/woff/ttf/otf) in `next.config.ts`.
- **1.6** `8761bdb` — Legacy URL audit: 3 of 4 already handled (two 301s, one 410). Added 301 from `/best-cyber-security-company` → `/best-cybersecurity-company`.
- **1.7** `d49b446` — Removed `noIndex: true` from brochure (25) and sample-report (2) pages; added all to sitemap. Owner confirmed indexing in Q8.
- **1.8** "250+" → "100+" clients in all 5 places (owner Q1, go-ahead 2026-11-17): Hero.tsx stat, AboutHero.tsx stat, StatsInfographic.tsx, /clients stat block and /clients body text ("over 100 organizations").
- **1.2 fix** — Homepage `<title>` rendered without " | Macksofy": the root layout's title template does not apply to `app/page.tsx` (same route segment). The homepage now sets the Option A title as an absolute title: `CERT-In Empanelled Cybersecurity Company India | Macksofy` (57 chars).

## Phase 4 — Multi-Location Schema (Hyderabad + Dubai)

Owner confirmed both offices (2026-11-21). Added to `lib/site.ts`:
- **Hyderabad**: 2nd Floor, Flat 214-A, Aditya Enclave, Nilgiri Block, Ameerpet, 500038. Phone +91 77939 60710.
- **Dubai**: Office 15, 19th Floor, Burj Gate Tower, Sheikh Zayed Road. Phone +971 55 785 7891.

Schema changes:
- Sitewide `localBusinessSchema()` now carries a `department` array with Hyderabad and Dubai as child LocalBusiness nodes (Google uses `department` to link branch offices to HQ).
- `CITY_OFFICE_ADDRESS` map expanded — Hyderabad and UAE city pages now emit their own LocalBusiness nodes with the correct address, phone and opening hours (Mon–Fri for Dubai, Mon–Sat for India).
- Per-city phone numbers via `CITY_OFFICE_PHONE` map.
- Hyderabad city page FAQ updated from "HITEC City, Madhapur" to actual address (Aditya Enclave, Ameerpet). Map query updated.
- Note: hero/body text on the Hyderabad page still references "HITEC City" in several places — a larger content update for a future pass.

## Phase 3b — Course Page Title Rewrites

16 of 22 course page seoTitles were 62–99 chars — clampTitle was silently eating the differentiating tail (course code, vendor, "Macksofy"). All rewritten to fit within the 60-char absolute budget while keeping the course code, topic keyword and brand:

- OffSec courses (OSCP, OSEP, OSWE, etc.): pattern "OSCP Training India 2026 | PEN-200 Bootcamp · Macksofy" (54 chars)
- EC-Council courses (CEH Practical, CHFI, CTIA, CSA, CPENT): pattern "CHFI Training Mumbai | Digital Forensics · Macksofy" (51 chars)
- Other (SOC Analyst, Web App Security): shortened similarly
- Also added OSCP India guide reference to the OSCP course FAQ ("How long does it take to clear OSCP+")

## Phase 3 — Low-CTR Blog Title Rewrites

7 blog posts on page 1–2 with CTR under 1% — titles rewritten to be more specific, action-oriented and click-worthy while staying under the 60-char absolute budget:

- **OSCP Mumbai**: "Bootcamp, Syllabus & Exam" → "Bootcamp, Fees & 90-Day Plan" (adds the two things searchers want: price and prep plan)
- **CERT-In audit guide**: added "2026" year signal and "What It Costs" (the top search intent is cost)
- **Red team certs**: "Best … Costs" → "OSEP vs CRTO vs CRTP" (names the certs searchers are comparing)
- **CPTS vs OSCP**: "CPTS Cost in India" → "CPTS vs OSCP 2026: Cost in India, Exam & Hiring Reality" (matches the comparison intent Google ranks it for)
- **Telecom rules**: "India Compliance" → "6-Hour Clock & Checklist" (the two most-searched specifics)
- **OSEP vs OSCP**: "Honest Red Team Comparison" → "Which One First for Red Team Careers?" (question = higher CTR)
- **DPDP rules**: "India Compliance Deadlines by May 2027" → "Every India Deadline Through May 2027" (more specific, 4 chars shorter)

Descriptions also tightened where over budget or generic.

## CERT-In "empanelment process" cannibalization (2026-11-17)

- GSC 11-09..11-15: `/audit/cert-in-empanelled-audit` ranked ~p16 for "cert-in empanelment process" (was p24-33, intermittent) while `/blog/cert-in-empanelment-process-2026` fell from p1-3 to p7-9; the shift started 11-07/08.
- Audit page: FAQ "How does a CERT-In empanelled audit differ from the empanelment process itself?" (63e2c53) reworded to the buyer question "Does a CERT-In empanelled audit make my organisation CERT-In empanelled?"; its markdown link never rendered (FAQAccordion prints plain text) and is removed. "CERT-In certification refers to the process by which…" reworded. Page now has 0 "empanelment process" mentions apart from the link below; `updated` 2026-11-17.
- New optional `intentNote` on audits (rendered under the hero verify line): CERT-In audit page links to the process guide with anchor "CERT-In empanelment process".
- Two links to the audit page with anchor "CERT-In empanelment" (vapt-cost-india-2026, penetration-testing-rfp-checklist-india-2026) now read "CERT-In empanelled auditor(s)".

## Laptops guide ranking drop (2026-11-17)

- GSC: page held ~p4 until 11-11, then 4.9/5.1/6.7/5.9 on 11-12..11-15; core queries "best laptop for cyber security students" p2.0 -> p7.9, "laptop for cyber security students" p2.4 -> p6.2. Rest of the site's non-brand queries flat (p18.5-20). Page healthy (indexed, crawled 11-14, canonical OK).
- Reverted the 11-08 CTR test (944cc81): search title and description back to the originals. The test showed no CTR lift and is the only change to the page before the slip.
- Not changed: on-page H1, content, `updated` date (2026-09-18). If positions do not recover within ~2 weeks of the next crawl, the next step is a real content refresh (current models and verified prices).

## Phase 2 — Title & Description Rewrites

- **2.1** — Rewrote 5 poorly-ranking service page titles + descriptions. All had generic "[Tech] India | [Stack]" format with no differentiator and near-identical "and a retest" description tails:
  - `/services/penetration-testing`: "Manual Pentest" → "CERT-In Empanelled" (key trust signal for buyers comparing vendors)
  - `/services/vapt`: was 59 chars (over budget, clamped). Now "Pricing from ₹40,000" (owner-confirmed price, only service page with a price in the SERP)
  - `/services/web-application-security`: title kept (46 chars, fits budget). Description rewritten with CERT-In mention.
  - `/services/api-security`: title kept (40 chars). Description rewritten with CERT-In mention.
  - `/services/mobile-application-security`: title kept (40 chars). Description rewritten.
  - All 5 `updated` dates set to 2026-11-20.
- **2.2** — `/services` index title: was 89 chars (city-stuffed, heavily truncated in SERPs). Now "Cybersecurity Services India & UAE" (34 chars + 11 = 45 total). Cities moved to description.
- **2.3** — `/about` title: was 89 chars ("About Macksofy Technologies — Cybersecurity Consulting & Training Since 2014", truncated). Now "About Macksofy — CERT-In Empanelled Since 2014" (46 chars, self-branded absolute title). Description rewritten.
- **2.4** — hreflang reviewed, left as-is: all three alternates (en-IN, en-AE, x-default) point to the same URL. This is technically valid per Google's docs (one URL serving multiple locales) and the site has no separate locale pages.

## Cloud-security indexing (2026-11-17)

- GSC: `/services/cloud-security` is still "Crawled - currently not indexed", last crawl 2026-07-18. The page is fine: 200, self-canonical, index/follow, in the sitemap, ~3,300 words, little text shared with the city cloud pages. The 11-08 fixes (sitemap `lastmod`, CSPM post link, sitemap resubmitted) have not triggered a recrawl. Google crawls this site's service pages slowly (8 of 24 last crawled in July, though indexed), and pages it has judged not worth indexing get revisited even less often.
- More crawl paths from pages Google visits: the VAPT coverage table rows now link to the matching service pages (network, web app, mobile, cloud, containers -> `/services/cloud-security#containers`). `/audit/iso-27017` and `/audit/iso-27018` now list Cloud Security first under related services (new `Audit.relatedServices` pin; before, the keyword matcher found no overlap and fell back to Pentest/VAPT/Web app). Other audit pages are unchanged.
- Page quality: H2 "Cloud audit accepted by every framework" -> "Cloud findings mapped to the frameworks you report against" (same softening as a5b9837). ISO/IEC 27017 added to the page's references.
- Sitemap `lastmod` 2026-11-17 for the four changed pages.
- Owner: GSC -> URL Inspection -> `/services/cloud-security` -> Request indexing. This is the only direct recrawl trigger; the API cannot do it.

## Counters, document dates, brochures (2026-12-16)

- Counters: `ComboStats`, `AuditDeepDive` and `VAvsPT` each had a private counter seeded at 0, so the HTML of city, audit and VAPT pages read "0+ engagements" and "IEC-0". All three now use the shared `components/motion/Counter.tsx`, which renders the real number on the server. It gained `decimals` and `grouping` props, and no longer resets off-screen counters to 0 on load: the real number stays in the DOM until the counter scrolls into view.
- Document dates: `PrintLayout` stamped "Issued <build date>" on every resource, sample report and brochure. It now takes an explicit `issued` value and omits the field when no date is known. Resources show `publishedYear`; brochures show the course's `updated` date if set.
- Brochures: back to `noindex, follow` and out of the sitemap (reverses 1.7 for brochures only).

## Internal links to case studies, resources and posts (2026-12-16)

- GSC reported case studies, resources and posts as "Crawled - currently not indexed". Most had 2-4 links from outside their index pages.
- "Related articles" on posts took the first three matches in file order, so recent posts collected most links. `buildRelatedPosts` (`lib/related.ts`) now ranks by shared rare tags and keywords, and spreads links across posts.
- New `content/crossLinks.ts`: which posts, audits, services and resources each case study and resource belongs with. Shown on posts, audits, case studies, resources and city-service pages via `RelatedLinks`. Unknown slugs fail the build. UAE city pages get no India-only resources.
- Case-study proof added to the web app, API, mobile and OT service pages; seven resources mapped to more services; contextual links added in post bodies.
- FAQ answers and blog table cells now render `[label](/path)` links; two posts were showing the raw markup to visitors. FAQ schema gets the plain label.

## GCC count labels (2026-12-16)

- Gurugram pentest and cloud-security pages said "600+ GCCs served", which conflicts with the "100+ clients" figure. Both now say "in coverage area", matching the wording already used elsewhere in `content/combos.ts`.

## Noida VAPT, Pune VAPT and OT/ICS post rewritten (2026-12-16)

- Google recrawled all three in November and still did not index them.
- Factual corrections, checked against the issuers where possible. Noida: the March 2020 RBI PA-PG guidelines were repealed on 2025-09-15; the page now cites the Payment Aggregator Master Direction (updated 2026-11-11) and the non-bank PSO cyber resilience directions (2026-11-05). Pune: "IEC-62443 LSL-3" is not a real term (levels are SL 1-4), TISAX has assessment levels and only ENX-approved providers assess, and the SEBI LODR reference was wrong (now Reg 21(4) and 27(2)(ba)). OT post: the CEA 2021 guidelines are replaced by the 2026 regulations, in force 2027-04-01. The CEA details come from published summaries, not the gazette PDF.
- Removed lines that could not be supported: named carmakers listed as if clients, a "2022 Bharat-auto ALPHV incident", "RBI accepted first read", and a same-day promise that contradicted itself.
- City-service pages can now carry `sections` (headed prose, tables, lists) and `readiness` (replaces the generic proposal cards), plus their own references via `combo:<city>:<service>` in `content/references.ts`.
