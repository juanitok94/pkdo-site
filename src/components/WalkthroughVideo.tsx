"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

/**
 * The barista-first walkthrough clip. It autoplays muted, so a plain "play"
 * event would fire for everyone. Instead this sends walkthrough_video_view
 * once, when at least half the video is on screen and playing, and
 * walkthrough_video_complete the first time it reaches the end.
 */
export function WalkthroughVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let viewed = false;
    let completed = false;
    let onScreen = false;

    const maybeView = () => {
      if (!viewed && onScreen && !video.paused) {
        viewed = true;
        track("walkthrough_video_view", { page_path: window.location.pathname });
      }
    };
    const onTime = () => {
      maybeView();
      // The clip loops, so "ended" never fires. Count the first pass instead.
      if (!completed && video.duration && video.currentTime >= video.duration - 0.5) {
        completed = true;
        track("walkthrough_video_complete", { page_path: window.location.pathname });
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        maybeView();
      },
      { threshold: 0.5 }
    );
    io.observe(video);
    video.addEventListener("playing", maybeView);
    video.addEventListener("timeupdate", onTime);
    return () => {
      io.disconnect();
      video.removeEventListener("playing", maybeView);
      video.removeEventListener("timeupdate", onTime);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="block w-full aspect-[9/16] rounded-[20px] bg-[#f5f0e8] object-cover"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}
