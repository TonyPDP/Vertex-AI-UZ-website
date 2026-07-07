import Reveal from "./Reveal";

/** Consistent section header: tag + title + optional sub. */
export default function SectionHeading({
  tag,
  title,
  sub,
  center,
  as: Heading = "h2",
}: {
  tag: string;
  title: string;
  sub?: string;
  center?: boolean;
  /** "h1" on page heroes for correct document outline */
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border hairline px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-accent2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {tag}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <Heading className="font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </Heading>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-sub sm:text-lg">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
