import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, User, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionTitle";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ParticleBackground } from "@/components/visuals/ParticleBackground";
import { GlowOrb } from "@/components/visuals/GlowOrb";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { AnswerBox } from "@/components/sections/AnswerBox";
import { References } from "@/components/sections/References";
import { LeadCapture } from "@/components/home/LeadCapture";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { getShortAnswer } from "@/content/shortAnswers";
import { buildMetadata } from "@/lib/seo";
import { POSTS, getPostBySlug } from "@/content/blog";
import type { BlogBlock } from "@/content/blog";
import { getAuthor, authorSchema } from "@/content/authors";
import { SERVICES } from "@/content/services";
import { BlogContent, BlogToc } from "@/components/blog/BlogContent";
import { SITE } from "@/lib/site";
import { dynamicOgImage, dynamicOgImagePath } from "@/lib/seo";
import { topicHubForPost } from "@/content/topicHubs";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { buildRelatedPosts } from "@/lib/related";
import { proofFor } from "@/lib/crossLinks";

/**
 * Word count from a post's blocks — used in BlogPosting schema's
 * `wordCount` field. Google references it for read-time signals; AI
 * search engines use it to gauge depth before deciding to cite.
 */
function postWordCount(blocks: BlogBlock[]): number {
  const count = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;
  let words = 0;
  for (const b of blocks) {
    if ("text" in b && typeof b.text === "string") {
      words += count(b.text);
    }
    if (b.type === "list") words += b.items.reduce((sum, item) => sum + count(item), 0);
    if (b.type === "table") {
      words += b.headers.reduce((sum, cell) => sum + count(cell), 0);
      words += b.rows.flat().reduce((sum, cell) => sum + count(cell), 0);
      if (b.caption) words += count(b.caption);
    }
    if (b.type === "code") words += count(b.code);
    if (b.type === "diagram" && b.caption) words += count(b.caption);
    if (b.type === "stat-row") {
      words += b.stats.reduce((sum, stat) => sum + count(stat.value) + count(stat.label), 0);
    }
    if (b.type === "comparison") {
      words += count(b.title ?? "") + count(b.left.label) + count(b.right.label);
      words += [...b.left.bullets, ...b.right.bullets].reduce((sum, item) => sum + count(item), 0);
    }
  }
  return words;
}

/**
 * Pick up to 3 services to surface as "related" on a blog post.
 * Heuristic: case-insensitive substring match between any of the
 * post's tags / keywords and service shortTitle. If nothing matches,
 * fall back to the universal-intent set (VAPT, Pentest, MSSP) which
 * fits most cybersecurity-blog readers. Server-side, no allocation
 * per-render at scale — runs once per post during SSG.
 */
/**
 * Explicit topic/synonym matcher mapping each of the 24 services to the
 * technical terms that actually appear in blog titles, slugs, categories,
 * tags, and keywords.
 *
 * The previous matcher compared only `shortTitle` substrings and silently
 * fell back to `vapt` / `penetration-testing` / `managed-soc` on most posts,
 * starving the other 21 service pages of internal links and reader referrals.
 */
const SERVICE_KEYWORDS: Record<string, string[]> = {
  "ai-pentesting": ["ai security", "ai-security", "llm", "rag", "prompt injection", "agentic", "mcp", "multimodal", "hallucination", "ai fairness", "ai model", "ai assistant", "ai chatbot", "ai infrastructure", "osai", "ai-300", "cert-in ai"],
  "api-security": ["api", "rest", "graphql", "grpc", "bola", "jwt", "oauth", "burp suite", "output validation"],
  "web-application-security": ["web app", "web application", "owasp", "burp", "oswe", "oswa", "wasa", "abdm", "xss", "sqli", "web security"],
  "mobile-application-security": ["mobile", "android", "ios", "masvs", "apk", "ipa"],
  "cloud-security": ["cloud", "aws", "azure", "gcp", "kubernetes", "k8s", "cspm", "cnapp", "cwpp", "ciem", "multi-cloud", "misconfiguration"],
  "source-code-review": ["source code", "code review", "sast", "sca", "secure coding", "oswe", "supply chain"],
  "red-teaming": ["red team", "red-team", "adversary", "crto", "crtp", "crte", "osep", "c2", "edr bypass", "assumed breach", "active directory"],
  "purple-teaming": ["purple team", "detection engineering", "att&ck", "mitre", "blue team", "regression test", "release gate"],
  "network-pentesting": ["network", "internal network", "active directory", "windows ad", "lateral movement", "nmap", "segmentation", "infrastructure"],
  "wireless-pentesting": ["wifi", "wi-fi", "wireless", "wpa", "802.1x", "rogue ap", "oswp"],
  "iot-ot-security": ["ot/ics", "ot ", "ics", "scada", "iec 62443", "cea", "power sector", "manufacturing", "critical infrastructure", "purdue"],
  "digital-forensics-incident-response": ["dfir", "incident response", "forensic", "ransomware", "breach", "evidence preservation", "ir playbook", "ecih", "gcih", "chfi", "compromise"],
  "malware-analysis": ["malware", "reverse engineering", "yara", "sandbox", "triage", "ransomware", "ioc", "artifact"],
  "threat-intelligence": ["threat intel", "threat-intel", "ctia", "misp", "opencti", "attack surface", "ioc", "exploitation"],
  "managed-soc": ["managed soc", "soc ", "siem", "osda", "wazuh", "splunk", "sentinel", "monitoring", "detection"],
  "managed-security-services": ["mssp", "mdr", "managed security", "24x7", "outsourced", "retainer", "managed detection"],
  "identity-security-zero-trust": ["zero trust", "zero-trust", "iam", "pam", "identity", "mfa", "tenant isolation", "privacy boundaries", "authorization", "rbac"],
  "network-security-architecture": ["segmentation", "architecture", "firewall", "ztna", "sase", "trust zone", "exposure review", "data residency"],
  "phishing-simulation": ["phishing", "awareness", "social engineering", "human risk", "lure"],
  "vciso": ["vciso", "ciso", "governance", "board", "rbi it", "dpdp", "gdpr", "iso 27001", "sebi", "compliance", "rfp", "vendor"],
  "staffing-service": ["staff augmentation", "staffing", "hiring", "careers", "jobs", "salary", "laptop", "role design", "contractor", "augmentation"],
  "annual-security-program": ["annual", "continuous", "roadmap", "rfp", "pricing", "cost", "programme", "program", "budget", "maturity", "release gate"],
  "penetration-testing": ["penetration testing", "pentest", "oscp", "cpts", "ceh", "pen-200", "learn one", "offsec", "offensive security"],
  "vapt": ["vapt", "vulnerability assessment", "cert-in", "rbi", "sebi", "wasa", "abdm", "telecom", "pdpl", "nesa", "uae"],
};

function pickRelatedServices(post: {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  keywords: string[];
}) {
  const haystack = [
    post.slug.replace(/-/g, " "),
    post.title,
    post.category,
    ...post.tags,
    ...post.keywords,
  ]
    .join(" | ")
    .toLowerCase();

  const scored = SERVICES.map((s) => {
    const terms = SERVICE_KEYWORDS[s.slug] ?? [s.shortTitle.toLowerCase()];
    let score = 0;
    for (const term of terms) {
      if (haystack.includes(term)) {
        // Weight slug/title matches higher than incidental keyword hits.
        score += post.title.toLowerCase().includes(term) || post.slug.replace(/-/g, " ").includes(term) ? 3 : 1;
      }
    }
    return { service: s, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.service.slug.localeCompare(b.service.slug))
    .slice(0, 3)
    .map((r) => r.service);

  if (scored.length >= 3) return scored;
  const defaults = ["vapt", "penetration-testing", "managed-soc"];
  const have = new Set(scored.map((s) => s.slug));
  for (const slug of defaults) {
    if (scored.length >= 3) break;
    if (have.has(slug)) continue;
    const found = SERVICES.find((s) => s.slug === slug);
    if (found) scored.push(found);
  }
  return scored;
}

const RELATED_POSTS = buildRelatedPosts(POSTS);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  if (!p) return {};
  return buildMetadata({
    // Prefer the hand-written SERP title. Without it a long display title is
    // truncated from the right, which deletes the very token the post ranks
    // for (see BlogPost.seoTitle). ogTitle deliberately keeps the full display
    // title — a social card has room the SERP does not.
    title: p.seoTitle ?? p.title,
    absoluteTitle: Boolean(p.seoTitle),
    description: p.seoDescription ?? p.description,
    path: `/blog/${p.slug}`,
    keywords: p.keywords,
    type: "article",
    publishedTime: p.date,
    modifiedTime: p.updated ?? p.date,
    authors: [p.author],
    ogKind: "blog",
    ogTitle: p.title,
    ogEyebrow: p.category,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  if (!p) notFound();
  const related = RELATED_POSTS.get(p.slug) ?? [];
  const url = `${SITE.url}/blog/${p.slug}`;
  const author = getAuthor(p.author);
  const relatedServices = pickRelatedServices(p);
  const wordCount = postWordCount(p.blocks);
  const shortAnswer = getShortAnswer(`blog:${p.slug}`);
  const topicHub = topicHubForPost(p.slug);
  const postOgImage = dynamicOgImage({
    title: p.title,
    eyebrow: p.category,
    kind: "blog",
    topic: p.category,
  });
  // Same image, relative path — rendered as the on-page featured hero.
  const heroImage = dynamicOgImagePath({
    title: p.title,
    eyebrow: p.category,
    kind: "blog",
    topic: p.category,
  });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Blog", url: "/blog" },
            { name: p.title, url: `/blog/${p.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: p.title,
            description: p.description,
            // `image` as an array satisfies Google's Article rich-result
            // requirement (≥1 image, ideally with aspect ratios for
            // 16x9 / 4x3 / 1x1). The dynamic OG image is 1200x630
            // (16x9-ish) — single entry is OK, Google fills missing
            // aspect ratios from this one if needed.
            image: [postOgImage],
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            keywords: p.keywords.join(", "),
            articleSection: p.category,
            wordCount,
            isAccessibleForFree: true,
            inLanguage: "en-IN",
            author: authorSchema(author),
            // reviewedBy — E-E-A-T signal when a post is reviewed by a second
            // credentialed author. Only emitted when a real reviewer is set.
            ...(p.reviewer && p.reviewer !== p.author
              ? { reviewedBy: authorSchema(getAuthor(p.reviewer)) }
              : {}),
            publisher: {
              "@type": "Organization",
              "@id": `${SITE.url}#organization`,
              name: SITE.name,
              url: SITE.url,
              logo: {
                "@type": "ImageObject",
                url: `${SITE.url}/logo.png`,
              },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            isPartOf: { "@id": `${SITE.url}#website` },
            about: p.tags.map((t) => ({ "@type": "Thing", name: t })),
            mentions: relatedServices.map((s) => ({
              "@type": "Service",
              "@id": `${SITE.url}/services/${s.slug}#service`,
              name: s.title,
              url: `${SITE.url}/services/${s.slug}`,
            })),
            ...(shortAnswer && {
              speakable: {
                "@type": "SpeakableSpecification",
                cssSelector: ["h1", "[data-answer-box]"],
              },
            }),
          },
          ...(p.faqs
            ? [faqSchema(p.faqs)]
            : []),
        ]}
      />

      <section className="relative isolate overflow-hidden">
        <ParticleBackground density={45} />
        <GlowOrb className="-top-40 left-1/2 -translate-x-1/2" color="cyan" size={500} />
        <Container className="relative pt-10 pb-10 sm:pt-14">
          <Breadcrumbs
            items={[
              { name: "Blog", href: "/blog" },
              { name: p.title, href: `/blog/${p.slug}` },
            ]}
          />
          <div className="mt-8 grid gap-12 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              {p.heroEyebrow && <Eyebrow>{p.heroEyebrow}</Eyebrow>}
              <h1 className="mt-5 font-display text-4xl font-black sm:text-5xl lg:text-6xl text-balance leading-[1.05]">
                {p.title}
              </h1>
              <p className="mt-5 text-lg text-fg-muted text-pretty">
                {p.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <Badge key={t} variant="cyan">
                    <Tag className="size-3" /> {t}
                  </Badge>
                ))}
              </div>
              {topicHub && (
                <Link
                  href={`/blog/category/${topicHub.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neon-cyan hover:underline underline-offset-4"
                >
                  Explore the {topicHub.name} topic hub
                  <ArrowRight className="size-4" />
                </Link>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg-faint">
                <span className="inline-flex items-center gap-2">
                  <User className="size-4 text-neon-cyan" />{" "}
                  {author.type === "person" ? (
                    <Link
                      href={`/team/${author.slug}`}
                      className="font-medium hover:text-neon-cyan transition-colors"
                    >
                      {p.author}
                    </Link>
                  ) : (
                    p.author
                  )}
                  {p.authorRole && (
                    <span className="text-fg-faint/70">· {p.authorRole}</span>
                  )}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="size-4 text-neon-cyan" />
                  {new Date(p.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                {p.showUpdatedDate && p.updated && p.updated !== p.date && (
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="size-4 text-neon-green" />
                    Updated{" "}
                    {new Date(p.updated).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </span>
                )}
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 text-neon-cyan" /> {p.readingTime}
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              {/* LCP: on mobile this two-column grid stacks, so the featured
                  card sits BELOW the fold — the measured LCP element is the
                  <h1> above. It was nevertheless marked fetchPriority="high",
                  which told the browser to race a 1200x630 PNG from the
                  /api/og Satori endpoint against the CSS and font needed to
                  paint that h1. On a mobile connection that is bandwidth
                  stolen directly from LCP.
                  Now lazy at default priority: it loads after the
                  above-the-fold work on mobile, and is still fetched promptly
                  on desktop where it IS in the initial viewport.
                  Deliberately a plain <img> rather than next/image — Vercel's
                  optimizer does not transform Function-sourced images, so the
                  optimizer hop returns a byte-identical PNG with weaker
                  caching than this endpoint's own 1-year immutable header.
                  See the note in app/api/og/route.tsx before trying again.
                  width/height reserve the aspect box, so nothing shifts
                  (CLS unchanged). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImage}
                alt={`${p.title} — ${p.category} · Macksofy`}
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-line shadow-2xl shadow-black/40"
              />
            </div>
          </div>
        </Container>
      </section>

      {shortAnswer && (
        <Container className="pt-2">
          <div className="max-w-3xl lg:ml-[25%]">
            <AnswerBox q={shortAnswer.q} a={shortAnswer.a} />
          </div>
        </Container>
      )}

      <Container className="py-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3 hidden lg:block">
            <BlogToc blocks={p.blocks} />
          </aside>
          <article className="lg:col-span-9 min-w-0 w-full max-w-3xl mx-auto lg:mx-0 prose-article">
            <BlogContent blocks={p.blocks} />
          </article>
        </div>
      </Container>

      {p.faqs && p.faqs.length > 0 && (
        <section className="py-16 bg-bg-1">
          <Container>
            <div className="max-w-3xl mx-auto">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-black text-fg sm:text-4xl text-balance">
                Quick answers.
              </h2>
              <div className="mt-10">
                <FAQAccordion faqs={p.faqs} />
              </div>
            </div>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section className="py-16">
          <Container>
            <Eyebrow color="purple">Read next</Eyebrow>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-black text-fg">
              Related articles
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group rounded-2xl glass p-5 ring-1 ring-transparent hover:ring-neon-cyan/40 transition-all flex flex-col"
                >
                  <Badge variant="purple" className="self-start">{r.category}</Badge>
                  <h3 className="mt-4 font-display font-bold text-fg group-hover:text-neon-cyan line-clamp-2">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm text-fg-muted line-clamp-3 flex-1">
                    {r.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neon-cyan">
                    Read article <ArrowRight className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <RelatedLinks
        items={proofFor("posts", p.slug)}
        eyebrow="Go deeper"
        heading="Case studies and free resources on this topic"
      />

      {relatedServices.length > 0 && (
        <section className="py-16 bg-bg-1">
          <Container>
            <Eyebrow color="cyan">Macksofy delivers</Eyebrow>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-black text-fg">
              Need help putting this into practice?
            </h2>
            <p className="mt-3 max-w-2xl text-fg-muted text-pretty">
              These Macksofy engagements line up with the topics in this post —
              fixed-price proposals within 48 hours, CERT-In format reports.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl glass p-5 ring-1 ring-transparent hover:ring-neon-cyan/40 transition-all flex flex-col"
                >
                  <Badge variant="cyan" className="self-start">
                    {s.category}
                  </Badge>
                  <h3 className="mt-4 font-display font-bold text-fg group-hover:text-neon-cyan">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-fg-muted line-clamp-3 flex-1">
                    {s.hero.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neon-cyan">
                    Explore service <ArrowRight className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <References pageKey={`blog:${p.slug}`} />

      <LeadCapture />
    </>
  );
}
