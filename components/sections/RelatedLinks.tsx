import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionTitle";
import type { LinkItem } from "@/lib/crossLinks";

/** Compact list of related case studies, resources and guides. */
export function RelatedLinks({
  items,
  eyebrow,
  heading,
  tone = "default",
}: {
  items: LinkItem[];
  eyebrow: string;
  heading: string;
  tone?: "default" | "raised";
}) {
  if (items.length === 0) return null;
  return (
    <section className={`py-16 ${tone === "raised" ? "bg-bg-1" : ""}`}>
      <Container>
        <Eyebrow color="amber">{eyebrow}</Eyebrow>
        <h2 className="mt-3 font-display text-2xl font-black text-fg sm:text-3xl text-balance">
          {heading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group block h-full rounded-2xl glass p-5 ring-1 ring-transparent transition-all hover:ring-neon-cyan/40"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-cyan">
                  {item.kind}
                </span>
                <span className="mt-2 block text-sm font-semibold leading-snug text-fg group-hover:text-neon-cyan">
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
