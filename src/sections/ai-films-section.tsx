"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { aiFilms } from "@/content/ai-films";
import { useReplayOnReentry } from "@/hooks/use-replay-on-reentry";
import type { AIFilm } from "@/types/ai-film";
import styles from "./music-artist-content-section.module.css";

type AIFilmCardProps = {
  film: AIFilm;
  supportsHover: boolean;
  shouldReduceMotion: boolean | null;
  onActivateVideo: (video: HTMLVideoElement) => void;
  onPauseVideo: (video: HTMLVideoElement) => void;
};

function AIFilmCard({
  film,
  supportsHover,
  shouldReduceMotion,
  onActivateVideo,
  onPauseVideo,
}: AIFilmCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasRenderedFrame, setHasRenderedFrame] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [requiresPlay, setRequiresPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = true;
  }, []);

  const prepareDelhiPreview = useCallback(() => {
    const video = videoRef.current;
    if (film.slug !== "delhi-launch-teaser" || !video || video.preload !== "none") return;

    video.preload = "metadata";
    video.load();
    setShouldPreload(true);
  }, [film.slug]);

  useEffect(() => {
    const card = cardRef.current;
    if (film.slug !== "delhi-launch-teaser" || !card) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) {
        prepareDelhiPreview();
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    observer.observe(card);
    return () => observer.disconnect();
  }, [film.slug, prepareDelhiPreview]);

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

  const restorePoster = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    onPauseVideo(video);
    video.muted = true;
    setHasRenderedFrame(false);
    setRequiresPlay(false);
  }, [onPauseVideo]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visibility = entry?.intersectionRatio ?? 0;

        if (visibility < 0.25) restorePoster();
      },
      { threshold: [0, 0.25] },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [restorePoster]);

  return (
    <article
      ref={cardRef}
      className={`group w-[82vw] shrink-0 snap-start sm:w-[min(48vw,23rem)] lg:w-auto ${styles.card}`}
      onPointerEnter={(event) => {
        if (!shouldReduceMotion && supportsHover && event.pointerType === "mouse") {
          prepareDelhiPreview();
          playWithAudio();
        }
      }}
      onPointerLeave={(event) => {
        if (supportsHover && event.pointerType === "mouse") restorePoster();
      }}
    >
      <div
        className={`${styles.cardFrame} rounded-[1.1rem] ${
          shouldReduceMotion
            ? ""
            : "lg:transition-transform lg:duration-300 lg:ease-out lg:group-hover:-translate-y-1"
        }`}
        style={{ aspectRatio: film.aspectRatio }}
      >
        <div className="relative z-[1] h-full overflow-hidden rounded-[inherit] bg-deep-ink shadow-[0_1rem_2.5rem_rgba(36,24,17,0.22)]">
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover ${
              shouldReduceMotion
                ? ""
                : "lg:transition-transform lg:duration-500 lg:ease-out lg:group-hover:scale-[1.012]"
            }`}
            loop
            playsInline
            preload={shouldPreload ? "metadata" : "none"}
            poster={film.poster}
            aria-label={`${film.title} preview`}
            onPlaying={() => setHasRenderedFrame(true)}
            onPause={() => setHasRenderedFrame(false)}
            onEmptied={() => setHasRenderedFrame(false)}
            onError={() => setHasRenderedFrame(false)}
          >
            <source src={film.previewVideo} type="video/mp4" />
          </video>
          <Image
            src={film.poster}
            alt=""
            fill
            sizes="(min-width: 1024px) min(31vw, 25rem), (min-width: 640px) min(48vw, 23rem), 82vw"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              hasRenderedFrame ? "opacity-0" : "opacity-100"
            }`}
          />
          <Link
            href={`/ai-films/${film.slug}`}
            aria-label={`View ${film.title}`}
            className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          />
          {(!supportsHover || requiresPlay) && !hasRenderedFrame ? (
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                playWithAudio();
              }}
              className="absolute left-1/2 top-1/2 z-20 inline-flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-light-text/45 bg-deep-ink/75 px-4 text-xs font-medium uppercase tracking-[0.12em] text-light-text backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              aria-label={`Play ${film.title} preview with sound`}
            >
              <span aria-hidden="true">▶</span> Play preview
            </button>
          ) : null}
        </div>
      </div>

      <div className="pt-6 sm:pt-7">
        <p className="eyebrow text-accent">{film.category}</p>
        <Link
          href={`/ai-films/${film.slug}`}
          className="mt-3 inline-block font-display text-[clamp(2rem,3vw,3.15rem)] font-bold leading-[0.94] tracking-[-0.045em] text-light-text transition-colors duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {film.title}
        </Link>
      </div>
    </article>
  );
}

export function AIFilmsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const filmsRef = useRef<HTMLDivElement>(null);
  const activePlaybackVideoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [supportsHover, setSupportsHover] = useState(false);
  const [isDesktopLayout, setIsDesktopLayout] = useState(false);
  const isCardRevealActive = useReplayOnReentry(filmsRef, shouldReduceMotion, 0.15, 0.05);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const updateSupportsHover = () => setSupportsHover(mediaQuery.matches);

    updateSupportsHover();
    mediaQuery.addEventListener("change", updateSupportsHover);
    return () => mediaQuery.removeEventListener("change", updateSupportsHover);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateDesktopLayout = () => setIsDesktopLayout(mediaQuery.matches);

    updateDesktopLayout();
    mediaQuery.addEventListener("change", updateDesktopLayout);
    return () => mediaQuery.removeEventListener("change", updateDesktopLayout);
  }, []);

  const resetActiveVideo = useCallback(() => {
    const activePlaybackVideo = activePlaybackVideoRef.current;
    if (activePlaybackVideo) {
      activePlaybackVideo.pause();
      activePlaybackVideo.muted = true;
    }

    activePlaybackVideoRef.current = null;
  }, []);

  const activateVideo = useCallback((video: HTMLVideoElement) => {
    const previousPlaybackVideo = activePlaybackVideoRef.current;
    if (previousPlaybackVideo && previousPlaybackVideo !== video) {
      previousPlaybackVideo.pause();
      previousPlaybackVideo.muted = true;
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

  return (
    <section
      ref={sectionRef}
      id="ai-films"
      className="overflow-hidden border-t border-light-text/16 bg-editorial-secondary py-24 text-light-text sm:py-32 lg:py-40"
      aria-labelledby="ai-films-title"
    >
      <motion.div
        className="page-shell"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-2xl">
          <p className="eyebrow text-accent">AI</p>
          <h2
            id="ai-films-title"
            className="mt-5 font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.9] tracking-[-0.055em]"
          >
            AI FILMS
          </h2>
        </div>

        <div
          ref={filmsRef}
          className="mt-14 -mr-5 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pr-5 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-16 sm:-mr-8 sm:gap-8 sm:pr-8 lg:mt-20 lg:mr-0 lg:grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20 lg:overflow-visible lg:pb-0 lg:pr-0 lg:snap-none [&::-webkit-scrollbar]:hidden"
        >
          {aiFilms.map((film, index) => {
            const shouldStagger = isDesktopLayout && !shouldReduceMotion;

            return (
              <motion.div
                key={film.slug}
                className="shrink-0 snap-start lg:min-w-0"
                initial={shouldStagger ? "hidden" : false}
                animate={shouldStagger ? (isCardRevealActive ? "visible" : "hidden") : "visible"}
                variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.62, delay: index * 0.075, ease: [0.22, 1, 0.36, 1] }}
              >
                <AIFilmCard
                  film={film}
                  supportsHover={supportsHover}
                  shouldReduceMotion={shouldReduceMotion}
                  onActivateVideo={activateVideo}
                  onPauseVideo={pauseVideo}
                />
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
