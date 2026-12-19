"use client";

import { useEffect, useRef } from "react";

/**
 * Silent looping clip that downloads and plays only while near the viewport.
 * Expects a poster frame next to the file: clip.mp4 -> clip.jpg
 */
export function LazyVideo({ src, ...props }: { src: string; width?: number; height?: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {}); // autoplay blocked: poster stays
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} src={src} poster={src.replace(/\.mp4$/i, ".jpg")} preload="none" muted loop playsInline {...props} />
  );
}
