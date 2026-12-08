"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AutoplayVideo.module.css";

/** Same breakpoints as the images (BRIEF §3); the browser picks one file on load. */
const DESKTOP = "(min-width: 1440px)";
const TABLET = "(min-width: 834px)";

/** <source> list, widest screen first; a size without its own file uses the next larger one. */
function videoSources(src: string, sizes?: { tablet?: string; mobile?: string }) {
  const tablet = sizes?.tablet ?? src;
  const mobile = sizes?.mobile ?? tablet;
  const list: { url: string; media?: string }[] = [];
  for (const item of [
    { url: src, media: DESKTOP },
    { url: tablet, media: TABLET },
    { url: mobile, media: undefined },
  ]) {
    const last = list[list.length - 1];
    // Same file as the size above: widen that entry instead of repeating it
    if (last?.url === item.url) last.media = item.media;
    else list.push({ ...item });
  }
  return list;
}

/**
 * A silent video that plays like a moving image (BRIEF › Videos, MOTION.md ›
 * Videos – playback):
 *   - starts when about half of it is on screen, loops while it stays visible;
 *   - pauses as soon as it has left the screen, and restarts from the
 *     beginning when it comes back into view;
 *   - a small pause / play button (WCAG 2.2.2), out of sight while the video
 *     plays: it shows on hover, on keyboard focus, while the visitor has it
 *     paused (or autoplay is off / refused), and for a moment after a tap on the video (tapping the video also pauses /
 *     plays it). A pause chosen by the visitor is kept until they press play;
 *   - reduced motion: no autoplay, the poster shows with the play button;
 *   - preload="none" + poster, so nothing downloads until it first plays;
 *   - `sizes`: smaller pre-shrunk files for tablet / phone screens (the browser
 *     downscales large videos roughly, so each screen gets one made for it).
 * `className` sizes the wrapper; the video fills it (object-fit: cover).
 */
export default function AutoplayVideo({
  src,
  sizes,
  poster,
  label,
  className,
}: {
  /** Desktop file (also used by smaller screens without their own) */
  src: string;
  sizes?: { tablet?: string; mobile?: string };
  poster: string;
  /** What the video shows, for screen readers */
  label: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Waiting for the visitor to press play: they paused it, reduced motion is on,
  // or the browser refused to autoplay. (Not when it is only paused off screen.)
  const [needsPlay, setNeedsPlay] = useState(false);
  // The visitor's choice: true = they paused it (or, with reduced motion, haven't pressed play)
  const userPaused = useRef(false);
  // Shows the button for a moment after a tap / click on the video
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    userPaused.current = reducedMotion;
    setNeedsPlay(reducedMotion);

    const play = () => {
      video.play().catch(() => {
        // Autoplay refused (e.g. power saving): show the play button
        setNeedsPlay(true);
      });
    };

    let leftScreen = true; // first entrance starts from the beginning too
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          if (userPaused.current) return;
          if (leftScreen) video.currentTime = 0;
          leftScreen = false;
          play();
        } else if (!entry.isIntersecting) {
          leftScreen = true;
          video.pause();
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    setFlash(true);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(false), 1500);
    if (video.paused) {
      userPaused.current = false;
      setNeedsPlay(false);
      video.play().catch(() => setNeedsPlay(true));
    } else {
      userPaused.current = true;
      setNeedsPlay(true);
      video.pause();
    }
  };

  return (
    <div
      className={[styles.wrapper, className, needsPlay || flash ? styles.showToggle : ""].filter(Boolean).join(" ")}
    >
      <video
        ref={videoRef}
        className={styles.video}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        // A tap / click on the video pauses or plays it too (mainly for touch)
        onClick={toggle}
      >
        {videoSources(src, sizes).map(({ url, media }) => (
          <source key={url} src={url} media={media} type="video/mp4" />
        ))}
      </video>
      <button
        type="button"
        className={styles.toggle}
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4.5 2.9v10.2a.9.9 0 0 0 1.37.77l8.1-5.1a.9.9 0 0 0 0-1.54l-8.1-5.1A.9.9 0 0 0 4.5 2.9Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
