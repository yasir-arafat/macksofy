import { SITE } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { AUDITS } from "@/content/audits";
import { COURSES } from "@/content/courses";
import { CITIES } from "@/content/cities";
import { POSTS } from "@/content/blog";
import { INDUSTRIES } from "@/content/industries";
import { CASE_STUDIES } from "@/content/caseStudies";
import { RESOURCES } from "@/content/resources";
import { TOPIC_HUBS } from "@/content/topicHubs";

export const dynamic = "force-static";

/**
 * /llms.txt — comprehensive plain-text content index for AI assistants,
 * answer engines, and research crawlers that choose to fetch it.
 *
 * Includes all offices, services, audits, industries, locations, case studies,
 * free resources, glossary, products, topic hubs, and all published guides.
 * Note: Search ranking depends on indexed HTML pages; this supplements them.
 */
export async function GET() {
  const lines: string[] = [];

  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(`> ${SITE.description}`);
  lines.push("");
  lines.push(`- Legal name: ${SITE.legalName}`);
  lines.push(`- Founded: ${SITE.founded} · Empanelled by CERT-In for Information Security Auditing Services`);
  lines.push(`- HQ (Mumbai): ${SITE.hq.street}, ${SITE.hq.locality}, ${SITE.hq.city} ${SITE.hq.postalCode}, ${SITE.hq.country} · ${SITE.phoneDisplay}`);
  lines.push(`- Office (Hyderabad): ${SITE.hyderabad.street}, ${SITE.hyderabad.locality}, ${SITE.hyderabad.city} ${SITE.hyderabad.postalCode}, ${SITE.hyderabad.country} · ${SITE.hyderabad.phoneDisplay}`);
  lines.push(`- Office (Dubai): ${SITE.uae.street}, ${SITE.uae.locality}, ${SITE.uae.city}, ${SITE.uae.country} · ${SITE.uae.phoneDisplay}`);
  lines.push(`- Contact: ${SITE.email} · ${SITE.url}/contact`);
  lines.push(`- Key pricing facts (India): Web application VAPT starts at ₹40,000 (typical market range ₹60,000–₹1.5 L); Red Teaming starts at ₹2,00,000; free retest within 30 days. UAE/GCC: request a scoped quote.`);
  lines.push(`- Core differentiator — AI-based testing & AI audits: Dedicated adversarial security testing and audit practice for LLM chatbots, multi-tenant RAG, autonomous agents, MCP servers, multimodal inputs and model APIs — mapped to OWASP LLM Top 10, CERT-In AI Security Auditing Guidelines v1.0, NIST AI RMF, ISO/IEC 42001 and DPDP. Key hubs: ${SITE.url}/services/ai-pentesting · ${SITE.url}/audit/iso-42001 · ${SITE.url}/best-cybersecurity-company · ${SITE.url}/blog/category/ai-security`);
  lines.push(`- Full reference summary: ${SITE.url}/llms-full.txt`);
  lines.push("");

  lines.push("## Cybersecurity Services");
  for (const s of SERVICES) {
    lines.push(
      `- [${s.title}](${SITE.url}/services/${s.slug}): ${s.seoDescription}`
    );
  }
  lines.push("");

  lines.push("## Compliance & Audit");
  for (const a of AUDITS) {
    lines.push(
      `- [${a.title}](${SITE.url}/audit/${a.slug}): ${a.seoDescription}`
    );
  }
  lines.push("");

  lines.push("## Industries Served");
  for (const i of INDUSTRIES) {
    lines.push(
      `- [${i.name}](${SITE.url}/industries/${i.slug}): ${i.seoDescription}`
    );
  }
  lines.push("");

  lines.push("## Delivery Locations");
  for (const c of CITIES) {
    lines.push(
      `- [${c.name}](${SITE.url}/locations/${c.slug}): ${c.hero.headline}`
    );
  }
  lines.push("");

  lines.push("## Case Studies (Anonymised)");
  for (const cs of CASE_STUDIES) {
    lines.push(
      `- [${cs.headline}](${SITE.url}/case-studies/${cs.slug}): ${cs.summary}`
    );
  }
  lines.push("");

  lines.push("## Free Resources, Checklists & Playbooks");
  for (const r of RESOURCES) {
    lines.push(
      `- [${r.title}](${SITE.url}/resources/${r.slug}): ${r.summary}`
    );
  }
  lines.push("");

  lines.push("## Training & Certifications");
  for (const c of COURSES) {
    lines.push(`- [${c.title}](${SITE.url}/training/${c.slug}): ${c.seoDescription}`);
  }
  lines.push("");

  lines.push("## Products & Sample Reports");
  lines.push(`- [PentAudit](${SITE.url}/products/pentaudit): Security assessment and audit workflow platform.`);
  lines.push(`- [LearnToExploit](${SITE.url}/products/learn-to-exploit): Hands-on cybersecurity labs and specialist offensive security tracks.`);
  lines.push(`- [Sample Penetration Testing Report](${SITE.url}/sample-reports/pentest): Redacted example of Macksofy's executive and technical pentest deliverable.`);
  lines.push(`- [Sample CERT-In Audit Report](${SITE.url}/sample-reports/cert-in-audit): Redacted example of a CERT-In format security audit report.`);
  lines.push(`- [Cybersecurity Glossary](${SITE.url}/glossary): Plain-language definitions of VAPT, SOC, cloud, DFIR, and India/GCC compliance terms.`);
  lines.push(`- [Why Choose Macksofy](${SITE.url}/best-cybersecurity-company): Overview of credentials, methodology, and service comparison.`);
  lines.push("");

  lines.push("## Topic Hubs");
  for (const hub of TOPIC_HUBS) {
    lines.push(
      `- [${hub.name}](${SITE.url}/blog/category/${hub.slug}): ${hub.description}`
    );
  }
  lines.push("");

  lines.push("## All Published Articles");
  const allPosts = [...POSTS].sort(
    (a, b) =>
      new Date(b.updated ?? b.date).getTime() -
      new Date(a.updated ?? a.date).getTime()
  );
  for (const p of allPosts) {
    lines.push(`- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.description}`);
  }
  lines.push("");

  lines.push("## Reference");
  lines.push(`- [Full Summaries (llms-full.txt)](${SITE.url}/llms-full.txt)`);
  lines.push(`- [Sitemap](${SITE.url}/sitemap.xml)`);
  lines.push(`- [RSS](${SITE.url}/feed.xml)`);
  lines.push(`- [Security Disclosure (security.txt)](${SITE.url}/.well-known/security.txt)`);
  lines.push(`- [Contact](${SITE.url}/contact)`);
  lines.push(`- [About](${SITE.url}/about)`);
  lines.push(`- [Clients](${SITE.url}/clients)`);
  lines.push(`- [Awards](${SITE.url}/awards)`);
  lines.push(`- [Press & Media](${SITE.url}/press)`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
