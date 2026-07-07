"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin accent progress bar at the very top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[95] h-0.5 origin-left bg-gradient-to-r from-accent to-accent2"
      style={{ scaleX }}
    />
  );
}
