"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Autoplaying muted loop over the hero poster. The poster image is the LCP element;
 * the video is only requested once the page has loaded and the browser is idle, so it
 * never competes with the first paint, and it fades in once it is actually playing.
 * Skipped for reduced-motion, data-saver and 2G users.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") return;
    const pick = () => setSrc(window.innerWidth < 768 ? site.media.heroVideoMobile : site.media.heroVideo);
    const hasIdle = typeof window.requestIdleCallback === "function";
    let handle = 0;
    const start = () => {
      handle = hasIdle ? window.requestIdleCallback(pick, { timeout: 2500 }) : window.setTimeout(pick, 800);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, []);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {});
  }, [src]);

  return (
    <video
      ref={ref}
      className="hero__video"
      data-ready={ready}
      src={src ?? undefined}
      onPlaying={() => setReady(true)}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
