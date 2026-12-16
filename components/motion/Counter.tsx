"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/**
 * useLayoutEffect on the client, useEffect on the server — React warns when
 * useLayoutEffect runs during SSR. The branch is constant per environment, so
 * hook order never changes within a single renderer.
 */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 1800,
  decimals = 0,
  grouping = true,
  className,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  /** Fixed decimal places, e.g. 1 for "99.9". */
  decimals?: number;
  /** Set false for identifiers such as "IEC-62443", which must not gain commas. */
  grouping?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  /**
   * The server HTML must carry the REAL number.
   *
   * This was seeded at 0, so every crawler and every no-JS visitor read
   * "0 + Years in business", "0 + Enterprise clients" on /about and the
   * homepage — the count-up only ever ran after hydration. Same failure class
   * as the Curriculum accordion: a client component whose INITIAL STATE is not
   * the content.
   *
   * The count-up is a progressive enhancement: the real value stays in the DOM
   * until the counter first scrolls into view, and only then restarts from 0.
   * Do not reset it earlier (e.g. on mount): search engines index the rendered
   * DOM without scrolling, so an early reset puts "0+" back in front of them.
   */
  const [count, setCount] = useState(value);
  const done = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if (done.current) return;
    // Respect reduced-motion by simply not animating — the real number is
    // already rendered, so there is nothing to reveal.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done.current = true;
      return;
    }
    // Already in the viewport: the visitor is looking at the real number the
    // server sent, and counting up from 0 would flicker on hydration.
    const rect = ref.current?.getBoundingClientRect();
    const onScreen =
      !!rect && rect.bottom > 0 && rect.top < window.innerHeight;
    if (onScreen) done.current = true;
  }, []);

  useEffect(() => {
    if (!inView || done.current) return;
    done.current = true;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const scale = 10 ** decimals;
      setCount(Math.floor(value * eased * scale) / scale);
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(value);
    };
    requestAnimationFrame(animate);
  }, [inView, value, duration, decimals]);

  return (
    <motion.span
      ref={ref}
      /**
       * `initial={false}` keeps the span VISIBLE in the server HTML. It used to
       * ship as `<span style="opacity:0">`, so the number was not just wrong —
       * it was hidden too. Same fix already applied to the homepage hero's
       * RevealWord.
       */
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={className}
    >
      {prefix}
      {count.toLocaleString("en-IN", {
        useGrouping: grouping,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </motion.span>
  );
}
