import { SITE } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { AUDITS } from "@/content/audits";
import { COURSES } from "@/content/courses";
import { CITIES } from "@/content/cities";
import { POSTS } from "@/content/blog";
import { INDUSTRIES } from "@/content/industries";
import { CASE_STUDIES } from "@/content/caseStudies";
import { RESOURCES } from "@/content/resources";
import { getShortAnswer } from "@/content/shortAnswers";

export const dynamic = "force-static";

/**
 * /llms-full.txt — Rich plain-text reference summary for AI assistants,
 * answer engines, and LLM retrieval systems.
 *
 * Includes confirmed multi-office NAP details, starting pricing facts,
 * direct-answer summaries (`shortAnswers`), key FAQs per service, case study
 * outcomes, free resources, audits, industries, locations, courses, and all
 * published blog guides.
 */
export async function GET() {
  const lines: string[] = [];
  const push = (s = "") => lines.push(s);

  push(`# ${SITE.name} — Complete AI Reference Summary`);
  push();
  push(`> ${SITE.description}`);
  push();
  push(`Source: ${SITE.url}/llms-full.txt`);
  push(`Index: ${SITE.url}/llms.txt`);
  push();

  // ── About / positioning / confirmed offices ──────────────────────
  push("## About Macksofy Technologies");
  push();
  push(`- **Legal Name**: ${SITE.legalName}`);
  push(`- **Founded**: ${SITE.founded}`);
  push(`- **Empanelment**: Empanelled by CERT-In for providing Information Security Auditing Services (MeitY, Government of India)`);
  push(`- **HQ (Mumbai)**: ${SITE.hq.street}, ${SITE.hq.locality}, ${SITE.hq.city} ${SITE.hq.postalCode}, ${SITE.hq.country} · ${SITE.phoneDisplay}`);
  push(`- **Office (Hyderabad)**: ${SITE.hyderabad.street}, ${SITE.hyderabad.locality}, ${SITE.hyderabad.city} ${SITE.hyderabad.postalCode}, ${SITE.hyderabad.country} · ${SITE.hyderabad.phoneDisplay}`);
  push(`- **Office (Dubai)**: ${SITE.uae.street}, ${SITE.uae.locality}, ${SITE.uae.city}, ${SITE.uae.country} · ${SITE.uae.phoneDisplay}`);
  push(`- **Markets**: India (pan-India delivery) + UAE / GCC`);
  push(`- **Email**: ${SITE.email}`);
  push(`- **Pricing facts (India)**: Web application VAPT starts at ₹40,000 (typical market range ₹60,000–₹1,50,000); Red Teaming starts at ₹2,00,000; free retest included within 30 days. UAE/GCC engagements are quoted on scope.`);
  push(`- **Client base**: 100+ clients across BFSI, fintech, SaaS, healthcare, manufacturing, energy, and government/PSU.`);
  push(`- **AI-Based Testing & AI Audits (Core Differentiator)**: Macksofy goes beyond conventional scanner-based VAPT with dedicated manual adversarial testing and audit readiness for AI applications — chatbots, multi-tenant RAG pipelines, autonomous agents, MCP servers, multimodal file/image/audio systems, model APIs, and fine-tuning/supply-chain paths. Technical evidence maps to OWASP Top 10 for LLM Applications, CERT-In AI Security Auditing Guidelines v1.0 (Nov 2026), NIST AI RMF, ISO/IEC 42001, and India DPDP. Primary pages: ${SITE.url}/services/ai-pentesting · ${SITE.url}/audit/iso-42001 · ${SITE.url}/best-cybersecurity-company · ${SITE.url}/blog/category/ai-security`);
  push(`- **WASA Audit & Safe-to-Host Certification (ABDM & Enterprise AppSec)**: As a CERT-In empanelled auditor, Macksofy delivers Web Application Security Assessments (WASA) mapped to OWASP Top 10, OWASP ASVS 4.0, SANS CWE Top 25, OWASP LLM Top 10, and ISO 27001 Annex A, issuing signed WASA / Safe-to-Host certificates for NHA ABDM M1/M2/M3 production access, RBI/SEBI filings, and enterprise SaaS RFPs. Primary pages: ${SITE.url}/audit/wasa-audit · ${SITE.url}/blog/abdm-m1-wasa-audit-guide-2026 · ${SITE.url}/blog/wasa-audit-checklist-owasp-asvs-2026 · ${SITE.url}/blog/wasa-vs-vapt-cert-in-audit-india-2026`);
  push();
  push("Macksofy is a cybersecurity consulting firm with three integrated practices: offensive security (penetration testing, VAPT, API/mobile/cloud/AI security, red teaming), defensive security (managed SOC, DFIR, malware analysis, threat intelligence, identity/Zero Trust), and compliance audits (CERT-In, RBI, SEBI, IRDAI, NCIIPC, ISO 27001, SOC 2, PCI-DSS, NESA, DESC, ADHICS, DPDP). The training practice delivers EC-Council ATC, Offensive Security exam-prep bootcamps, CompTIA tracks, and customized corporate cybersecurity training.");
  push();

  // ── Services (with short answers + top FAQs) ─────────────────────
  push("## Cybersecurity Services");
  push();
  for (const s of SERVICES) {
    push(`### ${s.title}`);
    push(`URL: ${SITE.url}/services/${s.slug}`);
    push(`Category: ${s.category}${s.updated ? ` · Updated: ${s.updated}` : ""}`);
    push();
    const sa = getShortAnswer(`service:${s.slug}`);
    if (sa) {
      push(`**${sa.q}** ${sa.a}`);
      push();
      if (sa.detail) {
        push(sa.detail);
        push();
      }
    }
    push(s.hero.description);
    push();
    if (s.businessImpact?.length) {
      push("**Business impact:**");
      for (const b of s.businessImpact) push(`- ${b}`);
      push();
    }
    if (s.industriesServed?.length) {
      push("**Industries served:** " + s.industriesServed.join("; "));
      push();
    }
    if (s.toolStack?.length) {
      push("**Tools:** " + s.toolStack.slice(0, 8).join(", "));
      push();
    }
    if (s.faqs?.length) {
      push("**Key Q&A:**");
      for (const faq of s.faqs.slice(0, 3)) {
        const cleanA = faq.a.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
        push(`- Q: ${faq.q}`);
        push(`  A: ${cleanA}`);
      }
      push();
    }
  }

  // ── Audits ───────────────────────────────────────────────────────
  push("## Compliance & Audit Practice");
  push();
  for (const a of AUDITS) {
    push(`### ${a.title}`);
    push(`URL: ${SITE.url}/audit/${a.slug}`);
    push(`Category: ${a.category}${a.updated ? ` · Updated: ${a.updated}` : ""}`);
    push();
    const sa = getShortAnswer(`audit:${a.slug}`);
    if (sa) {
      push(`**${sa.q}** ${sa.a}`);
      push();
    }
    push(a.hero.description);
    push();
    if (a.whyItMatters) {
      push(a.whyItMatters);
      push();
    }
    if (a.applicability?.length) {
      push("**Applicability:**");
      for (const x of a.applicability.slice(0, 6)) push(`- ${x}`);
      push();
    }
    if (a.frameworks?.length) {
      push("**Frameworks:** " + a.frameworks.slice(0, 5).join("; "));
      push();
    }
  }

  // ── Courses ──────────────────────────────────────────────────────
  push("## Training & Certifications");
  push();
  for (const c of COURSES) {
    push(`### ${c.title}`);
    push(`URL: ${SITE.url}/training/${c.slug}`);
    push(`Code: ${c.code} · Level: ${c.level} · Vendor: ${c.vendor}`);
    if (c.priceINR) push(`Price (INR): ₹${c.priceINR.toLocaleString("en-IN")}`);
    push();
    push(c.hero.description);
    push();
    if (c.outcomes?.length) {
      push("**Outcomes:**");
      for (const o of c.outcomes.slice(0, 5)) push(`- ${o}`);
      push();
    }
  }

  // ── Industries ───────────────────────────────────────────────────
  push("## Industries Served");
  push();
  for (const i of INDUSTRIES) {
    push(`### ${i.name}`);
    push(`URL: ${SITE.url}/industries/${i.slug}`);
    push();
    push(i.hero.headline);
    push();
    if (i.hero.description) {
      push(i.hero.description);
      push();
    }
  }

  // ── Locations ────────────────────────────────────────────────────
  push("## Delivery Locations");
  push();
  for (const c of CITIES) {
    push(`### ${c.name}`);
    push(`URL: ${SITE.url}/locations/${c.slug}`);
    push();
    push(c.hero.headline);
    push();
    if (c.hero.description) {
      push(c.hero.description);
      push();
    }
  }

  // ── Case Studies ─────────────────────────────────────────────────
  push("## Case Studies (Anonymised)");
  push();
  for (const cs of CASE_STUDIES) {
    push(`### ${cs.headline}`);
    push(`URL: ${SITE.url}/case-studies/${cs.slug}`);
    push(`Sector: ${cs.sector} · Region: ${cs.region} · Engagement: ${cs.engagement} · Year: ${cs.year}`);
    push();
    push(cs.summary);
    push();
    if (cs.metrics?.length) {
      push("**Key metrics:**");
      for (const m of cs.metrics) push(`- ${m.value} ${m.label}${m.sub ? " (" + m.sub + ")" : ""}`);
      push();
    }
  }

  // ── Resources ────────────────────────────────────────────────────
  push("## Resources (Whitepapers, Cheatsheets, Checklists)");
  push();
  for (const r of RESOURCES) {
    push(`### ${r.title}`);
    push(`URL: ${SITE.url}/resources/${r.slug}`);
    push(`Type: ${r.type} · Sectors: ${r.sector.join(", ")} · Year: ${r.publishedYear}`);
    push();
    push(r.summary);
    push();
  }

  // ── All blog posts ───────────────────────────────────────────────
  push("## All Published Guides & Articles");
  push();
  const allPosts = [...POSTS].sort(
    (a, b) =>
      new Date(b.updated ?? b.date).getTime() -
      new Date(a.updated ?? a.date).getTime(),
  );
  for (const p of allPosts) {
    push(`### ${p.title}`);
    push(`URL: ${SITE.url}/blog/${p.slug}`);
    push(`Published: ${p.date}${p.updated ? " · Updated: " + p.updated : ""} · Category: ${p.category}`);
    const sa = getShortAnswer(`blog:${p.slug}`);
    push();
    if (sa) {
      push(`**Short answer:** ${sa.a}`);
    } else {
      push(p.description);
    }
    push();
  }

  // ── Reference ────────────────────────────────────────────────────
  push("## Reference URLs");
  push();
  push(`- Sitemap: ${SITE.url}/sitemap.xml`);
  push(`- LLMs index: ${SITE.url}/llms.txt`);
  push(`- LLMs full (this file): ${SITE.url}/llms-full.txt`);
  push(`- RSS: ${SITE.url}/feed.xml`);
  push(`- Security disclosure: ${SITE.url}/.well-known/security.txt`);
  push(`- Contact: ${SITE.url}/contact`);
  push(`- About: ${SITE.url}/about`);
  push(`- Glossary: ${SITE.url}/glossary`);
  push(`- Sample Pentest Report: ${SITE.url}/sample-reports/pentest`);
  push(`- Sample CERT-In Audit Report: ${SITE.url}/sample-reports/cert-in-audit`);
  push(`- Press & Media: ${SITE.url}/press`);
  push();
  push("---");
  push();
  push(`Last generated: ${new Date().toISOString()} — auto-rebuilt on every deploy from the source content files.`);

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
