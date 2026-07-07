"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { SITE } from "@/data/site";
import { track } from "@/lib/analytics";

/**
 * ITEM 1 — Featured showreel, directly below the hero.
 * - preload="none" + IntersectionObserver: the video file is not requested
 *   until the section approaches the viewport (LCP untouched, bandwidth saved)
 * - autoplay muted loop playsInline once loaded
 * - shimmer loading state; unmute toggle; play tracked once
 * - if /videos/showreel.mp4 is missing, the section removes itself —
 *   no broken player is ever shown
 */
export default function Showreel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(true);
  const played = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (failed || !SITE.showreel) return null;

  return (
    <section ref={wrapRef} aria-label="Showreel" className="mx-auto -mt-10 max-w-5xl px-5 pb-8 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl border hairline bg-card shadow-[0_24px_80px_rgba(59,130,246,0.12)]">
        {!ready && (
          <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-gradient-to-br from-card via-card2 to-card" />
        )}
        <video
          ref={videoRef}
          src={near ? SITE.showreel : undefined}
          className="aspect-video w-full object-cover"
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="none"
          onLoadedData={() => setReady(true)}
          onError={() => setFailed(true)}
          onPlay={() => {
            if (!played.current) {
              played.current = true;
              track("video_play", { video: "showreel" });
            }
          }}
        />
        {ready && (
          <button
            onClick={() => {
              const v = videoRef.current;
              if (!v) return;
              v.muted = !muted;
              setMuted(!muted);
              track("video_unmute_toggle", { muted: String(!muted) });
            }}
            aria-label={muted ? "Unmute showreel" : "Mute showreel"}
            className="glass absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full text-body transition-colors hover:border-accent"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}
      </div>
    </section>
  );
}
