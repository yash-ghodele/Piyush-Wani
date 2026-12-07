"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function subscribeMediaQuery(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function useMediaQuery(query: string): boolean | null {
  return useSyncExternalStore(
    (onStoreChange) => subscribeMediaQuery(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => null
  );
}

/**
 * Loads only the desktop or mobile hero background video for the active
 * viewport, blends the bright studio frames softly into Warm Ivory, and
 * disables autoplay when the user prefers reduced motion.
 */
export function HeroVideoBackdrop() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  if (isDesktop === null || prefersReducedMotion) {
    return null;
  }

  const videoSrc = isDesktop
    ? "/videos/hero-desktop.mp4"
    : "/videos/hero-mobile.mp4";
  const isReady = loadedSrc === videoSrc;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <video
        key={videoSrc}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setLoadedSrc(videoSrc)}
        className={cn(
          "h-full w-full object-cover object-center mix-blend-multiply sepia-[0.14] contrast-[0.98] transition-opacity duration-700",
          isDesktop ? "scale-100 opacity-70" : "scale-[1.18] opacity-60",
          !isReady && "opacity-0"
        )}
      />

      {/* Directional Warm Ivory readability scrim */}
      <div
        className={cn(
          "absolute inset-0",
          isDesktop
            ? "bg-gradient-to-r from-ivory/92 via-ivory/60 to-ivory/20"
            : "bg-gradient-to-b from-ivory/82 via-ivory/55 to-ivory/88"
        )}
      />

      {/* Soft top and bottom edge feathering */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ivory to-transparent" />
    </div>
  );
}
