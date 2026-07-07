"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/** Animated stat counter — eases up when scrolled into view. */
export default function Counter({
  value,
  decimals,
  suffix,
}: {
  value: number;
  decimals: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let t0: number | null = null;
    let raf: number;
    const step = (t: number) => {
      if (t0 === null) t0 = t;
      let k = Math.min((t - t0) / 1400, 1);
      k = 1 - Math.pow(1 - k, 3);
      setN(value * k);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      {n.toFixed(decimals)}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}
