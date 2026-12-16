/**
 * Smart pickers for cross-linking between detail pages. Each picker is
 * deterministic + pure so it can run inside generateStaticParams /
 * server components at build time.
 *
 * Why these exist: prior to this, audit and training detail pages
 * surfaced "related" entries via `.slice(0, 3)` — first three in the
 * content array. That gave every audit/course the same three "related"
 * neighbours regardless of topic, which Googlebot reads as low-quality
 * internal linking. The pickers below score candidates against the
 * current page's category / vendor / keywords so the related strip
 * actually reflects topical adjacency, raising the inbound link
 * relevance for deep templated pages.
 */
import type { Audit } from "@/content/audits";
import type { Course } from "@/content/courses";
import type { Industry } from "@/content/industries";
import type { BlogPost } from "@/content/blog";
import type { Resource } from "@/content/resources";
import type { Service } from "@/content/services";
import type { TopicHub } from "@/content/topicHubs";

type Scored<T> = { item: T; score: number };

function lower(set: Iterable<string>): Set<string> {
  return new Set(Array.from(set, (s) => s.toLowerCase()));
}

function overlapCount(a: Iterable<string>, b: Iterable<string>): number {
  const bs = lower(b);
  let n = 0;
  for (const x of a) if (bs.has(x.toLowerCase())) n++;
  return n;
}

function topN<T>(scored: Scored<T>[], n: number): T[] {
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((s) => s.item);
}

/**
 * Pick related audits. Score:
 *  +5 same category
 *  +3 same authority flag (both regulator-mandated, or both not)
 *  +keywords-overlap
 *  +frameworks-overlap × 2
 * Falls back to the first non-self entries if no candidate scores > 0.
 */
export function pickRelatedAudits(
  current: Audit,
  all: Audit[],
  n = 3
): Audit[] {
  const others = all.filter((x) => x.slug !== current.slug);
  const scored: Scored<Audit>[] = others.map((x) => {
    let score = 0;
    if (x.category === current.category) score += 5;
    if (!!x.authority === !!current.authority) score += 3;
    score += overlapCount(current.keywords, x.keywords);
    score += overlapCount(current.frameworks, x.frameworks) * 2;
    return { item: x, score };
  });
  const picked = topN(scored, n);
  if (picked.length >= n) return picked;
  const seen = new Set(picked.map((p) => p.slug));
  for (const o of others) {
    if (picked.length >= n) break;
    if (!seen.has(o.slug)) picked.push(o);
  }
  return picked;
}

/**
 * Pick related courses. Score:
 *  +5 same vendor
 *  +3 same level
 *  +keywords-overlap
 */
export function pickRelatedCourses(
  current: Course,
  all: Course[],
  n = 3
): Course[] {
  const others = all.filter((x) => x.slug !== current.slug);
  const scored: Scored<Course>[] = others.map((x) => {
    let score = 0;
    if (x.vendor === current.vendor) score += 5;
    if (x.level === current.level) score += 3;
    score += overlapCount(current.keywords, x.keywords);
    return { item: x, score };
  });
  const picked = topN(scored, n);
  if (picked.length >= n) return picked;
  const seen = new Set(picked.map((p) => p.slug));
  for (const o of others) {
    if (picked.length >= n) break;
    if (!seen.has(o.slug)) picked.push(o);
  }
  return picked;
}

/**
 * Pick related industries by regulator overlap.
 * +regulators-overlap × 3
 * +keywords-overlap
 */
export function pickRelatedIndustries(
  current: Industry,
  all: Industry[],
  n = 3
): Industry[] {
  const others = all.filter((x) => x.slug !== current.slug);
  const scored: Scored<Industry>[] = others.map((x) => {
    let score = 0;
    score += overlapCount(current.regulators, x.regulators) * 3;
    score += overlapCount(current.keywords, x.keywords);
    return { item: x, score };
  });
  const picked = topN(scored, n);
  if (picked.length >= n) return picked;
  const seen = new Set(picked.map((p) => p.slug));
  for (const o of others) {
    if (picked.length >= n) break;
    if (!seen.has(o.slug)) picked.push(o);
  }
  return picked;
}

/**
 * Pick blog posts to surface on an audit detail page. Match on
 * frameworks / keywords / category / tags. Returns top N by score.
 */
export function pickBlogPostsForAudit(
  audit: Audit,
  posts: BlogPost[],
  n = 3
): BlogPost[] {
  const auditTerms = new Set<string>([
    audit.shortTitle.toLowerCase(),
    audit.category.toLowerCase(),
    ...audit.frameworks.map((f) => f.toLowerCase()),
    ...audit.keywords.map((k) => k.toLowerCase()),
  ]);
  const scored: Scored<BlogPost>[] = posts.map((p) => {
    let score = 0;
    const tagSet = lower(p.tags);
    const keywordSet = lower(p.keywords);
    for (const term of auditTerms) {
      if (tagSet.has(term)) score += 3;
      if (keywordSet.has(term)) score += 2;
      if (p.title.toLowerCase().includes(term)) score += 1;
    }
    return { item: p, score };
  });
  return topN(scored, n);
}

/** Below this, two posts share too little to force a link between them. */
const MIN_SIMILARITY = 3;

/**
 * "Related articles" for every blog post: slug → related posts, most similar
 * first.
 *
 * This used to be "first three posts in the array sharing a tag or category",
 * so a handful of recent posts collected nearly all the links and older posts
 * got none. Two changes:
 *  - Similarity weights each shared tag by how rare it is: sharing "Kerberos"
 *    says far more than sharing "India". Words shared between the posts'
 *    keywords count a little, so a post with unusual tags still matches.
 *  - Each time a post is picked, its score for the next page drops, so links
 *    spread across equally relevant posts instead of piling onto one. A post
 *    still picked fewer than twice then replaces an over-linked third pick on
 *    the pages most similar to it.
 * Deterministic: depends only on the order and tags of `all`.
 */
export function buildRelatedPosts(
  all: BlogPost[],
  n = 3
): Map<string, BlogPost[]> {
  const tagsOf = new Map(all.map((p) => [p.slug, lower(p.tags)]));
  const wordsOf = new Map(
    all.map((p) => [
      p.slug,
      new Set(p.keywords.join(" ").toLowerCase().match(/[a-z][a-z0-9+-]+/g) ?? []),
    ])
  );
  const countUses = (sets: Iterable<Set<string>>) => {
    const uses = new Map<string, number>();
    for (const set of sets)
      for (const t of set) uses.set(t, (uses.get(t) ?? 0) + 1);
    return uses;
  };
  const tagUses = countUses(tagsOf.values());
  const wordUses = countUses(wordsOf.values());

  const similarity = (a: BlogPost, b: BlogPost) => {
    let score = a.category === b.category ? 1 : 0;
    const otherTags = tagsOf.get(b.slug)!;
    for (const t of tagsOf.get(a.slug)!)
      if (otherTags.has(t)) score += Math.log(all.length / tagUses.get(t)!);
    const otherWords = wordsOf.get(b.slug)!;
    for (const w of wordsOf.get(a.slug)!)
      if (otherWords.has(w)) score += 0.2 * Math.log(all.length / wordUses.get(w)!);
    return score;
  };

  const picks = new Map<string, number>();
  const result = new Map<string, BlogPost[]>();
  for (const post of all) {
    const chosen = topN(
      all
        .filter((x) => x.slug !== post.slug)
        .map((x) => ({
          item: x,
          score: similarity(post, x) / (1 + 0.35 * (picks.get(x.slug) ?? 0)),
        })),
      n
    );
    for (const c of chosen) picks.set(c.slug, (picks.get(c.slug) ?? 0) + 1);
    result.set(post.slug, chosen);
  }

  for (const post of all) {
    const hosts = topN(
      all
        .filter((x) => x.slug !== post.slug)
        .map((x) => ({ item: x, score: similarity(post, x) }))
        .filter((s) => s.score >= MIN_SIMILARITY),
      10
    );
    for (const host of hosts) {
      if ((picks.get(post.slug) ?? 0) >= 2) break;
      const list = result.get(host.slug)!;
      const last = list[list.length - 1];
      if (!last || list.includes(post) || picks.get(last.slug)! < 4) continue;
      list[list.length - 1] = post;
      picks.set(last.slug, picks.get(last.slug)! - 1);
      picks.set(post.slug, (picks.get(post.slug) ?? 0) + 1);
    }
  }
  return result;
}

/**
 * Pick assessment/services to surface on an audit detail page and
 * vice-versa. Prior to this the audit ↔ service subtrees only linked
 * "upward" to their hubs, leaving deep audit pages with thin inbound
 * internal PageRank (a driver of the "Discovered – currently not
 * indexed" backlog). A reciprocal, topically-scored cross-link densifies
 * the graph so Googlebot has more crawlable paths into each deep page.
 *
 * Score = keyword overlap (audit.keywords ↔ service.keywords, +2 each)
 *       + framework/term appearing in the other side's title/keywords (+1).
 * Falls back to popular services / first audits when nothing scores.
 */
export function pickServicesForAudit(
  audit: Audit,
  services: Service[],
  n = 3
): Service[] {
  const auditTerms = lower([
    audit.shortTitle,
    ...audit.frameworks,
    ...audit.keywords,
  ]);
  // Editor-pinned services first (Audit.relatedServices), then keyword matches.
  const pinned = (audit.relatedServices ?? [])
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => !!s)
    .slice(0, n);
  const pinnedSlugs = new Set(pinned.map((s) => s.slug));
  const scored: Scored<Service>[] = services
    .filter((s) => !pinnedSlugs.has(s.slug))
    .map((s) => {
      let score = overlapCount(s.keywords, auditTerms) * 2;
      const svcTerms = lower([s.shortTitle, s.title, ...s.keywords]);
      for (const t of auditTerms) if (svcTerms.has(t)) score += 1;
      return { item: s, score };
    });
  const picked = [...pinned, ...topN(scored, n - pinned.length)];
  if (picked.length >= n) return picked;
  const seen = new Set(picked.map((p) => p.slug));
  // Deterministic fallback: popular services first, then declaration order.
  const rest = [...services].sort(
    (a, b) => Number(!!b.popular) - Number(!!a.popular)
  );
  for (const s of rest) {
    if (picked.length >= n) break;
    if (!seen.has(s.slug)) picked.push(s);
  }
  return picked;
}

export function pickAuditsForService(
  service: Service,
  audits: Audit[],
  n = 3
): Audit[] {
  const svcTerms = lower([
    service.shortTitle,
    service.title,
    ...service.keywords,
  ]);
  const scored: Scored<Audit>[] = audits.map((a) => {
    let score = overlapCount(a.keywords, svcTerms) * 2;
    const auditTerms = lower([a.shortTitle, ...a.frameworks, ...a.keywords]);
    for (const t of svcTerms) if (auditTerms.has(t)) score += 1;
    return { item: a, score };
  });
  const picked = topN(scored, n);
  if (picked.length >= n) return picked;
  const seen = new Set(picked.map((p) => p.slug));
  const rest = [...audits].sort(
    (a, b) => Number(!!b.authority) - Number(!!a.authority)
  );
  for (const a of rest) {
    if (picked.length >= n) break;
    if (!seen.has(a.slug)) picked.push(a);
  }
  return picked;
}

/**
 * Pick audits to surface on a resource detail page. Match on
 * topics / sector / keyword overlap.
 */
export function pickAuditsForResource(
  resource: Resource,
  audits: Audit[],
  n = 2
): Audit[] {
  const resourceTerms = new Set<string>([
    ...resource.topics.map((t) => t.toLowerCase()),
    ...resource.keywords.map((k) => k.toLowerCase()),
  ]);
  const scored: Scored<Audit>[] = audits.map((a) => {
    let score = 0;
    const auditTerms = lower([
      a.shortTitle,
      a.category,
      ...a.frameworks,
      ...a.keywords,
    ]);
    for (const term of resourceTerms) {
      if (auditTerms.has(term)) score += 2;
    }
    return { item: a, score };
  });
  return topN(scored, n);
}

/**
 * Guides that support a commercial page (service or audit), newest first.
 *
 * Two sources, merged and de-duplicated:
 *  1. posts in the topic hub whose `primaryService` is this page, and
 *  2. posts whose body already links to this page (in-text, CTA or bare path).
 *
 * Why: the October 2026 audit found the newest buyer guides "unknown to
 * Google" — they were linked only from category hubs Googlebot had not yet
 * discovered. Service pages are indexed and recrawled weekly, so a reciprocal
 * "guides" strip gives Googlebot a path from a known page to each new post,
 * and to the hub itself. Newest-first is deliberate: the posts that need a
 * discovery path are the recent ones.
 */
export function pickGuidesForPage(
  href: string,
  posts: BlogPost[],
  hubs: TopicHub[],
  n = 4
): { hub: TopicHub | undefined; posts: BlogPost[] } {
  const hub = hubs.find((h) => h.primaryService.href === href);
  const fromHub = new Set(hub?.postSlugs ?? []);
  const escaped = href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const linksHere = new RegExp(`${escaped}(?![\\w/-])`);
  const picked = posts
    .filter((p) => fromHub.has(p.slug) || linksHere.test(JSON.stringify(p.blocks)))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, n);
  return { hub, posts: picked };
}
