import { AUDITS } from "@/content/audits";
import { POSTS } from "@/content/blog";
import { CASE_STUDIES } from "@/content/caseStudies";
import { CASE_STUDY_LINKS, RESOURCE_LINKS } from "@/content/crossLinks";
import { RESOURCES } from "@/content/resources";
import { SERVICES } from "@/content/services";

/** A link ready to render: `kind` is the visible label above the title. */
export interface LinkItem {
  href: string;
  kind: string;
  title: string;
}

const bySlug = <T extends { slug: string }>(all: T[]) =>
  new Map(all.map((x) => [x.slug, x]));
const posts = bySlug(POSTS);
const audits = bySlug(AUDITS);
const resources = bySlug(RESOURCES);
const caseStudies = bySlug(CASE_STUDIES);
const services = bySlug(SERVICES);

// A typo here would silently drop a link, so fail the build instead.
for (const [known, map] of [
  [resources, RESOURCE_LINKS],
  [caseStudies, CASE_STUDY_LINKS],
] as const) {
  for (const [slug, link] of Object.entries(map)) {
    const bad = [
      ...(known.has(slug) ? [] : [slug]),
      ...link.posts.filter((s) => !posts.has(s)),
      ...(link.audits ?? []).filter((s) => !audits.has(s)),
      ...(link.services ?? []).filter((s) => !services.has(s)),
      ...(link.resources ?? []).filter((s) => !resources.has(s)),
    ];
    if (bad.length > 0)
      throw new Error(`content/crossLinks.ts: unknown slug(s) under "${slug}": ${bad.join(", ")}`);
  }
}

type Study = (typeof CASE_STUDIES)[number];
type Res = (typeof RESOURCES)[number];

const studyItem = (c: Study): LinkItem => ({
  href: `/case-studies/${c.slug}`,
  kind: "Case study",
  title: c.headline,
});
const resourceItem = (r: Res): LinkItem => ({
  href: `/resources/${r.slug}`,
  kind: r.type,
  title: r.title,
});
const postItem = (slug: string): LinkItem => ({
  href: `/blog/${slug}`,
  kind: "Guide",
  title: posts.get(slug)!.title,
});

/** Case studies and resources that name this blog post or audit. */
export function proofFor(kind: "posts" | "audits", slug: string): LinkItem[] {
  return [
    ...CASE_STUDIES.filter((c) => CASE_STUDY_LINKS[c.slug]?.[kind]?.includes(slug)).map(studyItem),
    ...RESOURCES.filter((r) => RESOURCE_LINKS[r.slug]?.[kind]?.includes(slug)).map(resourceItem),
  ];
}

/**
 * Case studies and resources for a city × service page. UAE pages get only
 * region-neutral resources: RBI, SEBI and CERT-In material does not apply there.
 */
export function proofForCityService(
  serviceSlug: string,
  cityName: string,
  isUae: boolean
): LinkItem[] {
  const mentionsCity = (c: Study) => Number(c.tags.includes(cityName));
  const inGulf = (c: Study) => Number(c.region !== "India");
  const studies = CASE_STUDIES.filter(
    (c) =>
      c.serviceSlug === serviceSlug ||
      CASE_STUDY_LINKS[c.slug]?.services?.includes(serviceSlug)
  ).sort((a, b) =>
    isUae ? inGulf(b) - inGulf(a) : mentionsCity(b) - mentionsCity(a) || inGulf(a) - inGulf(b)
  );
  const matching = RESOURCES.filter(
    (r) =>
      r.relatedServiceSlugs?.includes(serviceSlug) &&
      (!isUae || r.region.some((x) => x !== "India"))
  );
  const items = [
    ...studies.slice(0, 2).map(studyItem),
    ...matching.slice(0, 4).map(resourceItem),
  ];
  // One lone card looks broken and the heading promises more than one.
  return items.length > 1 ? items : [];
}

/** Guides and resources shown on a case study page. */
export function readingForCaseStudy(slug: string): LinkItem[] {
  const link = CASE_STUDY_LINKS[slug];
  if (!link) return [];
  return [
    ...(link.resources ?? []).map((s) => resourceItem(resources.get(s)!)),
    ...link.posts.map(postItem),
  ];
}

/** Guides and case studies shown on a resource page. */
export function readingForResource(slug: string): LinkItem[] {
  return [
    ...(RESOURCE_LINKS[slug]?.posts ?? []).map(postItem),
    ...CASE_STUDIES.filter((c) => CASE_STUDY_LINKS[c.slug]?.resources?.includes(slug)).map(studyItem),
  ];
}
