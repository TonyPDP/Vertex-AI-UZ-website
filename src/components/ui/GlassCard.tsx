import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Shared glass panel — the card language of the whole site. */
export default function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-7 transition-all duration-300",
        hover && "hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_48px_rgba(59,130,246,0.12)]",
        className
      )}
    >
      {children}
    </div>
  );
}
