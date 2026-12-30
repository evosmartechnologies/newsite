"use client";

import { useEffect, useRef } from "react";

export default function SolutionsSpotlightVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const playVideo = () => {
      void video.play().catch((error: unknown) => {
        if (error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "AbortError")) return;
        console.error("Could not play a solution highlight video.", error);
      });
    };

    if (!("IntersectionObserver" in window)) {
      playVideo();
      return () => video.pause();
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) playVideo();
        else video.pause();
      });
    }, { rootMargin: "0px", threshold: 0.15 });

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="evo-highlighted-card-video"
      muted
      playsInline
      loop
      preload="none"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
