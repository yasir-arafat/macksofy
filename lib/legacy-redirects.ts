// Legacy PHP → Next.js URL map for the macksofy.com migration.
// See /root/macksofy-new-seo/migration/php_to_nextjs_redirects.md for rationale.
//
// SINGLE SOURCE OF TRUTH for all redirects/gone-responses. Two lists:
//   PHP_REDIRECTS  — permanent 301s wired into next.config.ts `redirects()`
//   PHP_GONE       — 410 Gone responses returned by proxy.ts middleware
// Adding/removing entries here updates both prod layers. Do NOT re-declare any
// of these in vercel.json — a hand-maintained edge duplicate drifted out of
// sync (stale destinations + missing entries) and was removed on 2026-07-25;
// next.config redirects + the proxy 410 handler cover everything below.

export type PhpRedirect = { source: string; destination: string };

export const PHP_REDIRECTS: PhpRedirect[] = [
  // Non-.php route rename + a renamed lead-magnet PDF. Previously these two
  // lived only in vercel.json; folded in here on 2026-07-25 so this file is the
  // complete source of truth.
  { source: "/services/dfir", destination: "/services/digital-forensics-incident-response" },
  { source: "/cert-in-12-hour-patch-mandate-macksofy-brief.pdf", destination: "/cert-in-12-hour-patch-mandate.pdf" },
  // Consolidated 2026-10-16: a second CEH v13 sales page with zero internal
  // links, competing with /training/ceh (the page that owns CEH intent under
  // the two-site plan). GSC Aug–Oct 2026: positions 36–59, 0 clicks. The route
  // source (app/ceh-v13-training, components/ceh/*) is left in place, now
  // unreachable, pending a decision on merging its curriculum sections.
  { source: "/ceh-v13-training", destination: "/training/ceh" },
  { source: "/best-cyber-security-company", destination: "/best-cybersecurity-company" },
  { source: "/blog/wasa-audit-checklist-owasp-asvs-2026", destination: "/blog/wasa-audit-checklist-owasp-asvs-2027" },
  { source: "/blog/wasa-vs-vapt-cert-in-audit-india-2026", destination: "/blog/wasa-vs-vapt-cert-in-audit-india-2027" },

  // Merged 2026-11-02: same-city VAPT and penetration-testing combo pages
  // targeted the same buyers, and Google indexed only one of each pair (the
  // other was "Discovered – not indexed" and never crawled). The kept page now
  // covers both terms and carries the dropped page's distinct FAQs.
  { source: "/locations/ahmedabad/penetration-testing", destination: "/locations/ahmedabad/vapt" },
  { source: "/locations/chennai/penetration-testing", destination: "/locations/chennai/vapt" },
  { source: "/locations/noida/penetration-testing", destination: "/locations/noida/vapt" },
  { source: "/locations/delhi/vapt", destination: "/locations/delhi/penetration-testing" },
  // Merged 2026-12-22: neither Pune page was indexed; /locations/pune/vapt
  // already covers connected-vehicle, TISAX, IT-services and plant OT scope.
  { source: "/locations/pune/penetration-testing", destination: "/locations/pune/vapt" },

  // The legacy PHP site's homepage. Unmapped .php paths are answered by the
  // Vercel WAF with 403 + x-vercel-mitigated: deny, which is the wrong answer
  // for this one specifically: /index.php is the single most-linked and
  // most-crawled URL any PHP site has, so a 403 both discards whatever link
  // equity points at it and invites crawlers to keep retrying. A mapped entry
  // here is answered by next.config redirects() BEFORE the WAF sees it —
  // that ordering is already proven by the other entries in this list.
  { source: "/index.php", destination: "/" },

  { source: "/about-us.php", destination: "/about" },
  { source: "/clients.php", destination: "/clients" },
  { source: "/contact-macksofy.php", destination: "/contact" },

  { source: "/best-ethical-hacking-training-in-mumbai.php", destination: "/training/ceh" },
  { source: "/best-ethical-hacking-course-in-mumbai.php", destination: "/training/ceh" },
  { source: "/best-certified-ethical-hacking-training-in-mumbai.php", destination: "/training/ceh" },
  { source: "/best-certified-forensic-investigator-training-in-mumbai.php", destination: "/training/chfi" },
  { source: "/best-security-analyst-training-in-mumbai.php", destination: "/training/csa" },

  { source: "/best-penetration-testing-company-in-mumbai.php", destination: "/services/penetration-testing" },
  { source: "/best-web-application-penetration-company-in-mumbai.php", destination: "/services/web-application-security" },
  { source: "/cloud-penetration-testing-in-mumbai.php", destination: "/services/cloud-security" },
  { source: "/mobile-penetration-testing-in-mumbai.php", destination: "/services/penetration-testing" },
  // Pointed at the /services catalogue back when no code-review page existed.
  // /services/source-code-review is live and indexed, so the residual link
  // equity should land on the page that answers the query. 2026-08-15.
  { source: "/code-review-company-in-mumbai.php", destination: "/services/source-code-review" },

  // Was 410 Gone, but it surfaced in GSC as "Not found (404)". Redirect the
  // residual link equity to the closest live page (we no longer offer web
  // design; /services is the nearest intent match). 2026-06-26.
  { source: "/best-website-designing-company-in-mumbai.php", destination: "/services" },

  { source: "/cehv9-brochure.pdf", destination: "/training/ceh/brochure" },
  { source: "/ecsa-v9-brochure.pdf", destination: "/training/cpent/brochure" },
  { source: "/chfi-brochure.pdf", destination: "/training/chfi/brochure" },
];

export const PHP_GONE: string[] = [
  "/best-graphic-designing-company-in-mumbai.php",
  "/best-search-engine-optimization-company-in-mumbai.php",
  "/online-reputation-management-company-in-mumbai.php",
  "/best-email-marketing-company-in-mumbai.php",
  "/internet-website-designers-in-mumbai.php",
  // "/best-website-designing-company-in-mumbai.php" — moved to PHP_REDIRECTS
  // (301 → /services) on 2026-06-26 to clear a GSC "Not found (404)".
  "/best-social-media-marketing-company-in-mumbai.php",
  "/web-application-development-in-mumbai.php",
  "/software-application.php",
  "/digital-marketing-company-in-mumbai.php",
  "/best-ecommerce-website-developers-in-mumbai.php",
  "/professional-graphic-designing-in-mumbai.php",
  "/js/style-switcher/color-switcher.html",
  "/js/style-switcher/styleselector.html",
];

export const PHP_GONE_SET: ReadonlySet<string> = new Set(PHP_GONE);
