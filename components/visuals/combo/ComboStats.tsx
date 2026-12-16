"use client";

import { Sparkles } from "lucide-react";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";

interface Stat {
  value: string;
  label: string;
}

function StatCounter({ raw }: { raw: string }) {
  // Animate the first run of digits (+ optional decimal); the rest is rendered
  // verbatim ("200+", "₹15L", "24×7", "IEC-62443").
  const match = raw.match(/^(\D*)(\d+(?:\.(\d+))?)(.*)$/);
  if (!match) return <span>{raw}</span>;
  const [, prefix, digits, fraction = "", suffix] = match;
  return (
    <Counter
      value={Number(digits)}
      prefix={prefix}
      suffix={suffix}
      decimals={fraction.length}
      grouping={false}
      duration={1400}
    />
  );
}

export function ComboStats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal as="div" y={14} delay={i * 0.07} duration={0.45}
          key={s.label + i}
          className="relative overflow-hidden rounded-2xl glass p-5 sm:p-6"
        >
          <div
            aria-hidden
            className="absolute -top-12 -right-12 size-32 rounded-full bg-neon-cyan/10 blur-2xl"
          />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg-faint">
              {String(i + 1).padStart(2, "0")}
            </span>
            <Sparkles className="size-3 text-fg-faint opacity-50" />
          </div>
          <div className="relative mt-4 font-display text-3xl sm:text-4xl font-black gradient-text leading-none tabular-nums">
            <StatCounter raw={s.value} />
          </div>
          <div className="relative mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-muted">
            {s.label}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
