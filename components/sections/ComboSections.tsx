import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { inline } from "@/components/ui/InlineText";
import type { ComboSection } from "@/content/combos";

/** Links as in `inline`, plus an optional `**bold lead-in**` at the start. */
function rich(text: string): ReactNode {
  const lead = /^\*\*(.+?)\*\*/.exec(text);
  if (!lead) return inline(text);
  return (
    <>
      <strong className="font-semibold text-fg">{lead[1]}</strong>
      {inline(text.slice(lead[0].length))}
    </>
  );
}

/** Headed sections of a city × service page: prose, one table or list, a note. */
export function ComboSections({ sections }: { sections: ComboSection[] }) {
  return (
    <div className="mt-14 space-y-14">
      {sections.map((sec) => (
        <FadeIn key={sec.heading}>
          <section className="space-y-5 text-fg-muted leading-relaxed text-pretty">
            <h2 className="font-display text-2xl font-black text-fg sm:text-3xl text-balance leading-tight">
              {sec.heading}
            </h2>
            {sec.paras?.map((p) => <p key={p}>{rich(p)}</p>)}
            {sec.table && (
              <div className="overflow-x-auto rounded-2xl ring-1 ring-line" tabIndex={0}>
                <table className="w-full min-w-[40rem] text-sm">
                  <caption className="sr-only">{sec.table.caption}</caption>
                  <thead className="bg-bg-2/50">
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="border-b border-line px-4 py-3 text-left font-display text-xs font-bold text-fg"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map(([first, ...rest]) => (
                      <tr key={first} className="border-b border-line/40 last:border-0">
                        <th scope="row" className="px-4 py-3 text-left align-top font-medium text-fg">
                          {inline(first)}
                        </th>
                        {rest.map((cell, i) => (
                          <td key={i} className="px-4 py-3 align-top">
                            {inline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {sec.list && (
              <ul className="list-disc space-y-3 pl-5 marker:text-neon-cyan">
                {sec.list.map((item) => (
                  <li key={item}>{rich(item)}</li>
                ))}
              </ul>
            )}
            {sec.note && <p>{rich(sec.note)}</p>}
          </section>
        </FadeIn>
      ))}
    </div>
  );
}
