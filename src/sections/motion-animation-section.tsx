"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { motionAnimationProjects, type MotionAnimationProject } from "@/content/motion-animation";

type MotionAnimationCardProps = {
  project: MotionAnimationProject;
  supportsHover: boolean;
  shouldReduceMotion: boolean | null;
  onActivateVideo: (video: HTMLVideoElement) => void;
  onPauseVideo: (video: HTMLVideoElement) => void;
};

function MotionAnimationCard({
  project,
  supportsHover,
  shouldReduceMotion,
  onActivateVideo,
  onPauseVideo,
}: MotionAnimationCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasRenderedFrame, setHasRenderedFrame] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [requiresPlay, setRequiresPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = true;
  }, []);

  const restorePoster = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    onPauseVideo(video);
    video.muted = true;
    video.currentTime = 0;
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
        setHasRenderedFrame(false);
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

    restorePoster();
  }, [playWithAudio, restorePoster, supportsHover]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if ((entry?.intersectionRatio ?? 0) < 0.25) restorePoster();
      },
      { threshold: [0, 0.25] },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [restorePoster]);

  return (
    <article
      ref={cardRef}
      className="group w-[82vw] shrink-0 snap-start sm:w-[min(48vw,23rem)] lg:w-[min(25vw,22rem)]"
      onPointerEnter={(event) => {
        if (!shouldReduceMotion && supportsHover && event.pointerType === "mouse") playWithAudio();
      }}
      onPointerLeave={(event) => {
        if (supportsHover && event.pointerType === "mouse") restorePoster();
      }}
    >
      <div
        className="relative aspect-[9/16] cursor-pointer overflow-hidden rounded-[1.1rem] bg-deep-ink shadow-[0_1rem_2.5rem_rgba(36,24,17,0.2)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-accent"
        style={{ aspectRatio: project.aspectRatio }}
        onClick={handleTap}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-contain"
          loop
          playsInline
          preload={shouldPreload ? "metadata" : "none"}
          poster={project.poster}
          aria-label={`${project.id} preview`}
          onPlaying={() => setHasRenderedFrame(true)}
          onPause={() => setHasRenderedFrame(false)}
          onEmptied={() => setHasRenderedFrame(false)}
          onError={() => setHasRenderedFrame(false)}
        >
          <source src={project.previewVideo} type="video/mp4" />
        </video>
        <Image
          src={project.poster}
          alt=""
          fill
          sizes="(min-width: 1024px) min(25vw, 22rem), (min-width: 640px) min(48vw, 23rem), 82vw"
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
            hasRenderedFrame ? "opacity-0" : "opacity-100"
          }`}
        />
        {(!supportsHover || requiresPlay) && !hasRenderedFrame ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              playWithAudio();
            }}
            className="absolute left-1/2 top-1/2 z-10 inline-flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-light-text/45 bg-deep-ink/75 px-4 text-xs font-medium uppercase tracking-[0.12em] text-light-text backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label="Play motion preview with sound"
          >
            <span aria-hidden="true">▶</span> Play preview
          </button>
        ) : null}
      </div>
    </article>
  );
}

export function MotionAnimationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const activePlaybackVideoRef = useRef<HTMLVideoElement | null>(null);
  const dragStateRef = useRef({ active: false, moved: false, startX: 0, startScrollLeft: 0 });
  const suppressClickRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const [supportsHover, setSupportsHover] = useState(false);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const updateSupportsHover = () => setSupportsHover(mediaQuery.matches);

    updateSupportsHover();
    mediaQuery.addEventListener("change", updateSupportsHover);
    return () => mediaQuery.removeEventListener("change", updateSupportsHover);
  }, []);

  const resetActiveVideo = useCallback(() => {
    const activeVideo = activePlaybackVideoRef.current;
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.muted = true;
      activeVideo.currentTime = 0;
    }

    activePlaybackVideoRef.current = null;
  }, []);

  const activateVideo = useCallback((video: HTMLVideoElement) => {
    const previousVideo = activePlaybackVideoRef.current;
    if (previousVideo && previousVideo !== video) {
      previousVideo.pause();
      previousVideo.muted = true;
      previousVideo.currentTime = 0;
    }

    activePlaybackVideoRef.current = video;
  }, []);

  const pauseVideo = useCallback((video: HTMLVideoElement) => {
    if (activePlaybackVideoRef.current !== video) return;

    video.pause();
    activePlaybackVideoRef.current = null;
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

  const updateScrollControls = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const maxScrollLeft = rail.scrollWidth - rail.clientWidth;
    setCanScrollBackward(rail.scrollLeft > 1);
    setCanScrollForward(rail.scrollLeft < maxScrollLeft - 1);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const observer = new ResizeObserver(updateScrollControls);
    observer.observe(rail);
    rail.addEventListener("scroll", updateScrollControls, { passive: true });
    updateScrollControls();

    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", updateScrollControls);
    };
  }, [updateScrollControls]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !supportsHover) return;

    const handleWheel = (event: WheelEvent) => {
      if (rail.scrollWidth <= rail.clientWidth) return;

      const delta = event.deltaY || event.deltaX;
      if (!delta) return;

      const maxScrollLeft = rail.scrollWidth - rail.clientWidth;
      const atStart = rail.scrollLeft <= 0;
      const atEnd = rail.scrollLeft >= maxScrollLeft - 1;

      if ((delta < 0 && atStart) || (delta > 0 && atEnd)) return;

      event.preventDefault();
      rail.scrollLeft += delta;
    };

    rail.addEventListener("wheel", handleWheel, { passive: false });
    return () => rail.removeEventListener("wheel", handleWheel);
  }, [supportsHover]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const rail = railRef.current;
    const firstCard = rail?.querySelector<HTMLElement>("article");
    if (!rail || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 0;
    rail.scrollBy({ left: direction * (firstCard.offsetWidth + gap), behavior: "smooth" });
  }, []);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rail = railRef.current;
      if (!rail || !supportsHover || event.pointerType !== "mouse" || event.button !== 0) return;

      dragStateRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        startScrollLeft: rail.scrollLeft,
      };
      rail.setPointerCapture(event.pointerId);
    },
    [supportsHover],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rail = railRef.current;
      const dragState = dragStateRef.current;
      if (!rail || !dragState.active || event.pointerType !== "mouse") return;

      const distance = event.clientX - dragState.startX;
      if (Math.abs(distance) > 4) {
        if (!dragState.moved) resetActiveVideo();
        dragState.moved = true;
        rail.scrollLeft = dragState.startScrollLeft - distance;
        event.preventDefault();
      }
    },
    [resetActiveVideo],
  );

  const handlePointerEnd = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    const dragState = dragStateRef.current;
    if (!rail || !dragState.active || event.pointerType !== "mouse") return;

    if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
    suppressClickRef.current = dragState.moved;
    dragStateRef.current.active = false;

    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="motion-animation"
      className="overflow-hidden border-t border-deep-ink/16 bg-mid-sage py-24 text-deep-ink sm:py-32 lg:py-40"
      aria-labelledby="motion-animation-title"
    >
      <div className="page-shell">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="motion-animation-title"
            className="font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.9] tracking-[-0.055em]"
          >
            MOTION / ANIMATION
          </h2>
          <div className="hidden shrink-0 items-center gap-2 lg:flex" aria-label="Motion video navigation">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollBackward}
              aria-label="Show previous motion videos"
              className="grid size-11 place-items-center rounded-full border border-deep-ink/25 text-lg transition-opacity duration-200 hover:border-deep-ink disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollForward}
              aria-label="Show next motion videos"
              className="grid size-11 place-items-center rounded-full border border-deep-ink/25 text-lg transition-opacity duration-200 hover:border-deep-ink disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="mt-14 -mr-5 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pr-5 [scrollbar-color:rgb(var(--color-deep-ink)/0.3)_transparent] [scrollbar-width:thin] active:cursor-grabbing sm:mt-16 sm:-mr-8 sm:gap-8 sm:pr-8 lg:mt-20 lg:-mr-16 lg:gap-8 lg:pr-16 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-deep-ink/30 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:h-1.5"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={(event) => {
            if (!suppressClickRef.current) return;

            event.preventDefault();
            event.stopPropagation();
          }}
        >
          {motionAnimationProjects.map((project) => (
            <MotionAnimationCard
              key={project.id}
              project={project}
              supportsHover={supportsHover}
              shouldReduceMotion={shouldReduceMotion}
              onActivateVideo={activateVideo}
              onPauseVideo={pauseVideo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
