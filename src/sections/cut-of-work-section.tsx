"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./cut-of-work-section.module.css";

const reels = [
  { src: "/reels/reel-01.mp4", poster: "/reels/reel-01.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-02.mp4", poster: "/reels/reel-02.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-03.mp4", poster: "/reels/reel-03.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-04.mp4", poster: "/reels/reel-04.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-05.mp4", poster: "/reels/reel-05.jpg", aspectRatio: "4 / 5" },
  { src: "/reels/reel-09.mp4", poster: "/reels/reel-09.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-10.mp4", poster: "/reels/reel-10.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-06.mp4", poster: "/reels/reel-06.jpg", aspectRatio: "4 / 5" },
  { src: "/reels/reel-07.mp4", poster: "/reels/reel-07.jpg", aspectRatio: "9 / 16" },
  { src: "/reels/reel-08.mp4", poster: "/reels/reel-08.jpg", aspectRatio: "9 / 16" },
] as const;

type Reel = (typeof reels)[number];

type ReelVideoProps = {
  reel: Reel;
  index: number;
  duplicate: boolean;
  supportsHover: boolean;
  shouldReduceMotion: boolean | null;
  onActivateVideo: (video: HTMLVideoElement) => void;
  onPauseVideo: (video: HTMLVideoElement) => void;
};

function ReelVideo({
  reel,
  index,
  duplicate,
  supportsHover,
  shouldReduceMotion,
  onActivateVideo,
  onPauseVideo,
}: ReelVideoProps) {
  const reelRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [requiresPlay, setRequiresPlay] = useState(false);
  const [hasRenderedFrame, setHasRenderedFrame] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = true;
  }, []);

  const restoreInitialFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    onPauseVideo(video);
    video.muted = true;
    if (video.readyState > HTMLMediaElement.HAVE_NOTHING) video.currentTime = 0;
    setHasRenderedFrame(false);
    setRequiresPlay(false);
  }, [onPauseVideo]);

  const playWithAudio = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setShouldPreload(true);
    onActivateVideo(video);
    video.muted = false;

    void video.play().then(
      () => setRequiresPlay(false),
      () => {
        video.pause();
        video.muted = true;
        video.currentTime = 0;
        setRequiresPlay(true);
      },
    );
  }, [onActivateVideo]);

  const handleTap = useCallback(() => {
    const video = videoRef.current;
    if (!video || supportsHover) return;

    if (video.paused) {
      playWithAudio();
      return;
    }

    restoreInitialFrame();
  }, [playWithAudio, restoreInitialFrame, supportsHover]);

  useEffect(() => {
    const reelElement = reelRef.current;
    if (!reelElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if ((entry?.intersectionRatio ?? 0) < 0.1) restoreInitialFrame();
      },
      { rootMargin: "128px 96px", threshold: [0, 0.1] },
    );

    observer.observe(reelElement);
    return () => observer.disconnect();
  }, [restoreInitialFrame]);

  return (
    <div
      ref={reelRef}
      className={styles.reel}
      style={{ aspectRatio: reel.aspectRatio }}
      role="button"
      tabIndex={duplicate ? -1 : 0}
      aria-label={duplicate ? undefined : `Play work reel ${index + 1} preview with sound`}
      onPointerEnter={(event) => {
        if (!shouldReduceMotion && supportsHover && event.pointerType === "mouse") playWithAudio();
      }}
      onPointerLeave={(event) => {
        if (supportsHover && event.pointerType === "mouse") restoreInitialFrame();
      }}
      onClick={handleTap}
      onKeyDown={(event) => {
        if (duplicate || supportsHover || (event.key !== "Enter" && event.key !== " ")) return;

        event.preventDefault();
        handleTap();
      }}
    >
      <video
        ref={videoRef}
        className={styles.video}
        loop
        playsInline
        preload={shouldPreload ? "metadata" : "none"}
        poster={reel.poster}
        aria-label={duplicate ? undefined : `Work reel ${index + 1}`}
        onPlaying={() => setHasRenderedFrame(true)}
        onPause={() => setHasRenderedFrame(false)}
        onEmptied={() => setHasRenderedFrame(false)}
        onError={() => setHasRenderedFrame(false)}
      >
        <source src={reel.src} type="video/mp4" />
      </video>
      <Image
        src={reel.poster}
        alt=""
        fill
        priority={!duplicate && index < 4}
        loading="eager"
        sizes="(max-width: 639px) 240px, 320px"
        className={`pointer-events-none absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-300 ${
          hasRenderedFrame ? "opacity-0" : "opacity-100"
        }`}
      />
      {requiresPlay ? (
        <button
          type="button"
          tabIndex={duplicate ? -1 : undefined}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            playWithAudio();
          }}
          className="absolute left-1/2 top-1/2 z-20 inline-flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-light-text/45 bg-deep-ink/75 px-4 text-xs font-medium uppercase tracking-[0.12em] text-light-text backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={`Play work reel ${index + 1} preview with sound`}
        >
          <span aria-hidden="true">▶</span> Play preview
        </button>
      ) : null}
    </div>
  );
}

function ReelSequence({
  duplicate = false,
  supportsHover,
  shouldReduceMotion,
  onActivateVideo,
  onPauseVideo,
}: {
  duplicate?: boolean;
  supportsHover: boolean;
  shouldReduceMotion: boolean | null;
  onActivateVideo: (video: HTMLVideoElement) => void;
  onPauseVideo: (video: HTMLVideoElement) => void;
}) {
  return (
    <div className={styles.sequence} aria-hidden={duplicate || undefined}>
      {reels.map((reel, index) => (
        <ReelVideo
          key={`${duplicate ? "duplicate" : "primary"}-${reel.src}`}
          reel={reel}
          index={index}
          duplicate={duplicate}
          supportsHover={supportsHover}
          shouldReduceMotion={shouldReduceMotion}
          onActivateVideo={onActivateVideo}
          onPauseVideo={onPauseVideo}
        />
      ))}
    </div>
  );
}

export function CutOfWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [supportsHover, setSupportsHover] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const updateSupportsHover = () => setSupportsHover(mediaQuery.matches);

    updateSupportsHover();
    mediaQuery.addEventListener("change", updateSupportsHover);
    return () => mediaQuery.removeEventListener("change", updateSupportsHover);
  }, []);

  const resetActiveVideo = useCallback(() => {
    const activeVideo = activeVideoRef.current;
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.muted = true;
      activeVideo.currentTime = 0;
    }

    activeVideoRef.current = null;
  }, []);

  const activateVideo = useCallback((video: HTMLVideoElement) => {
    const previousVideo = activeVideoRef.current;
    if (previousVideo && previousVideo !== video) {
      previousVideo.pause();
      previousVideo.muted = true;
      previousVideo.currentTime = 0;
    }

    activeVideoRef.current = video;
  }, []);

  const pauseVideo = useCallback((video: HTMLVideoElement) => {
    if (activeVideoRef.current !== video) return;

    video.pause();
    activeVideoRef.current = null;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) resetActiveVideo();
      },
      { threshold: 0 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [resetActiveVideo]);

  useEffect(() => resetActiveVideo, [resetActiveVideo]);

  return (
    <section
      ref={sectionRef}
      className="border-t border-deep-ink/16 bg-soft-sage py-24 text-deep-ink sm:py-32 lg:py-40"
      aria-labelledby="cut-of-work-title"
    >
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="eyebrow text-deep-sage">Reel</p>
          <h2
            id="cut-of-work-title"
            className="mt-5 font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.9] tracking-[-0.055em]"
          >
            A CUT OF THE WORK
          </h2>
          <p className="mt-7 text-base leading-relaxed text-muted-ink sm:text-lg">
            Motion, AI, music, brands, and everything in between.
          </p>
        </div>
      </div>

      <div className={`mt-10 sm:mt-14 ${styles.viewport}`}>
        <div className={styles.track}>
          <ReelSequence
            supportsHover={supportsHover}
            shouldReduceMotion={shouldReduceMotion}
            onActivateVideo={activateVideo}
            onPauseVideo={pauseVideo}
          />
          <ReelSequence
            duplicate
            supportsHover={supportsHover}
            shouldReduceMotion={shouldReduceMotion}
            onActivateVideo={activateVideo}
            onPauseVideo={pauseVideo}
          />
        </div>
      </div>
    </section>
  );
}
