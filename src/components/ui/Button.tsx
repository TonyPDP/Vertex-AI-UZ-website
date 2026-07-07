import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Shared CTA button. Renders <a> for external hrefs, next Link otherwise. */
export default function Button({
  href,
  track,
  variant = "solid",
  size = "md",
  className,
  children,
  external,
}: {
  href: string;
  variant?: "solid" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
  external?: boolean;
  /** analytics event name — handled by the delegated listener in Analytics.tsx */
  track?: string;
}) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 will-change-transform",
    size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
    variant === "solid"
      ? "bg-accent text-white shadow-[0_0_28px_rgba(59,130,246,0.35)] hover:bg-accent2 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
      : "border hairline-strong text-body hover:border-accent hover:text-accent2",
    className
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} data-track={track}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-track={track}>
      {children}
    </Link>
  );
}
