"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import { FILM_LENGTH, FILM_TITLE } from "@/lib/film";
import PhotoFrame from "./PhotoFrame";

/** The square cut, 28.6 s, played from this site's own files. Give a re-cut a new version in the name: the host caches mp4 files for a week. */
const FILM_SRC = "/sfgeo-who-is-sfgeo-film-v1.mp4";
/** If the first frame has not played by now, hand over to the player's own controls so the visitor is never stuck on a spinner. */
const STALL_MS = 6000;
/** The frame is at most 480 px wide (360 px for the vertical frame), so the poster never needs more. */
const SIZES = {
  square: "(max-width: 1024px) min(calc(100vw - 48px), 480px), 480px",
  vertical: "(max-width: 1024px) min(calc(100vw - 48px), 360px), 360px",
};
/** The vertical frame is 22.5 rem wide at most, which makes it 640 px tall on a desktop. */
const DEFAULT_WRAPPER = { square: "w-full max-w-[30rem]", vertical: "w-full max-w-[22.5rem]" };

/** Below the sm breakpoint (640 px) the disc is centred near the bottom of the frame with the label centred under it as one unit, clear of the floating call and text buttons at the bottom corners of a phone. From sm up it is the row at bottom left. */
const CONTROL_ROW = "absolute bottom-5 left-5 right-5 flex items-center gap-4 max-sm:bottom-6 max-sm:flex-col max-sm:gap-2";
const CONTROL_LABEL = "text-[11px] font-semibold uppercase tracking-[0.25em] text-white max-sm:pl-[0.25em]";
const DISC_BASE = "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white";
const DISC_SHADOW = "shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)]";

type Phase = "idle" | "loading" | "stalled" | "playing";

/** The players that are showing the browser's own controls on screen right now. While there is one, the root element carries data-film-playing. */
const showingControls = new Set<symbol>();
function syncRoot() {
  const root = document.documentElement;
  if (showingControls.size) root.setAttribute("data-film-playing", "");
  else root.removeAttribute("data-film-playing");
}

/** The play disc and label, the whole frame tappable. Shared by the player and by anything that stands in for it before a tap. */
function PlayControl({ onClick, ariaLabel, buttonRef, labelClassName = "" }: { onClick: () => void; ariaLabel: string; buttonRef?: Ref<HTMLButtonElement>; labelClassName?: string }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="group absolute inset-0 z-10 block h-full w-full cursor-pointer text-left focus-visible:outline-none"
    >
      <span className={CONTROL_ROW}>
        <span className={`${DISC_BASE} text-forest-green ${DISC_SHADOW} transition-transform duration-500 motion-safe:group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#050A07]`}>
          <svg className="h-5 w-5 translate-x-px" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className={labelClassName ? `${CONTROL_LABEL} ${labelClassName}` : CONTROL_LABEL}>Play With Sound</span>
      </span>
    </button>
  );
}

/**
 * A film as a click-to-play block, in the site's own photo frame.
 *
 * - Nothing is fetched until the visitor presses play: the video element has
 *   no source and preload="none" at render, and the poster is a still served
 *   by the site as an optimised image.
 * - The source is attached and play() is called inside the click, so phones
 *   start it, with sound, on the one tap. If the first load fails, the next
 *   tap attaches the source again and loads it afresh.
 * - The poster stays up until the first frame is playing, so there is no black
 *   flash. If the file stalls, the player's own controls appear after a few
 *   seconds. When the film ends it returns to the poster and the play control.
 * - The frame keeps its shape from the first paint, square or 9:16 vertical:
 *   starting moves nothing.
 * - A captions track, when given, is offered in the player's own controls and
 *   is not shown by default.
 */
export default function FilmPlayer({
  /** The still shown before the tap: each page uses its own, from /public. */
  poster,
  /** The film file. Defaults to the square captioned cut. */
  src = FILM_SRC,
  shape = "square",
  /** The length as the page words it, for the accessible name. */
  length = FILM_LENGTH,
  /** A WebVTT captions file, shown only if the visitor turns it on. */
  captions,
  /** The wrapper's width classes. Replaces the default rather than stacking on it. */
  wrapperClassName = DEFAULT_WRAPPER[shape],
  delay = 0,
}: {
  poster: string;
  src?: string;
  shape?: "square" | "vertical";
  length?: string;
  captions?: { src: string; label: string };
  wrapperClassName?: string;
  delay?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const played = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [onScreen, setOnScreen] = useState(false);

  // Keyboard focus follows the visible control. The video is hidden from assistive technology until the
  // film starts, so it takes focus once it is no longer hidden. When the film ends or fails the player is
  // hidden again and focus goes back to the play control, unless the visitor has already tabbed on elsewhere.
  useEffect(() => {
    if (!played.current) return;
    if (phase === "loading") videoRef.current?.focus({ preventScroll: true });
    else if (phase === "idle") {
      const a = document.activeElement;
      if (!a || a === document.body || a === videoRef.current) buttonRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  // Is any of the frame on screen? The video fills the frame, so it stands in for it.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver((entries) => setOnScreen(entries[entries.length - 1].isIntersecting));
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // While this player shows the browser's controls (playing or stalled, paused or not) and is on screen, the floating
  // buttons step aside. Leaving the screen, ending, failing back to the still or unmounting all hand them back.
  const controlsShowing = phase === "playing" || phase === "stalled";
  useEffect(() => {
    if (!controlsShowing || !onScreen) return;
    const id = Symbol("film");
    showingControls.add(id);
    syncRoot();
    return () => {
      showingControls.delete(id);
      syncRoot();
    };
  }, [controlsShowing, onScreen]);

  // A stalled download must not leave a spinner with no way out.
  useEffect(() => {
    if (phase !== "loading") return;
    const t = window.setTimeout(() => setPhase((p) => (p === "loading" ? "stalled" : p)), STALL_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    // First tap, or the last load failed and left the element in an error state: attach the source and load it afresh.
    if (!v.getAttribute("src") || v.error) {
      v.setAttribute("src", src);
      v.load();
    } else v.currentTime = 0;
    played.current = true;
    setPhase("loading");
    v.play().catch(() => setPhase("idle"));
  };

  const finish = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitDisplayingFullscreen?: boolean; webkitExitFullscreen?: () => void }) | null;
    if (v) {
      if (document.fullscreenElement === v) void document.exitFullscreen();
      // iPhone uses its own native full-screen player.
      else if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen?.();
    }
    setPhase("idle");
  };

  const idle = phase === "idle";
  const showVideo = phase === "playing" || phase === "stalled";
  const title = `${FILM_TITLE} (${length.toLowerCase()})`;
  // A phone held sideways makes the vertical frame about 140 px wide: the words would break, so only the disc stays.
  const labelCls = shape === "vertical" ? "[@media(max-height:500px)]:hidden" : "";

  return (
    <PhotoFrame src={poster} alt="" aspect={shape === "vertical" ? "aspect-[9/16]" : "aspect-square"} sizes={SIZES[shape]} scrim="strong" wrapperClassName={wrapperClassName} delay={delay}>
      <video
        ref={videoRef}
        preload="none"
        playsInline
        controls={!idle}
        controlsList="nodownload"
        disablePictureInPicture
        tabIndex={idle ? -1 : 0}
        aria-hidden={idle || undefined}
        aria-label={title}
        onPlaying={() => setPhase("playing")}
        onEnded={finish}
        onError={() => setPhase("idle")}
        className={`peer absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-500 ${
          phase === "playing" ? "bg-[#050A07]" : ""
        } ${showVideo ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        {captions && <track kind="captions" srcLang="en" label={captions.label} src={captions.src} />}
      </video>
      {/* Keyboard focus on the playing video: drawn inside the frame so its overflow does not clip it. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-xl opacity-0 ring-2 ring-white shadow-[0_0_0_4px_rgba(5,10,7,0.55)] peer-focus-visible:opacity-100"
      />
      {idle && <PlayControl buttonRef={buttonRef} onClick={start} ariaLabel={`Play With Sound: ${title}`} labelClassName={labelCls} />}
      {/* Always in the page so a screen reader is already listening when the text appears. */}
      <span role="status" className="sr-only">
        {phase === "loading" ? "Loading the film" : ""}
      </span>
      {phase === "loading" && (
        <span aria-hidden="true" className={`${CONTROL_ROW} pointer-events-none z-10`}>
          <span className={`${DISC_BASE} ${DISC_SHADOW}`}>
            <span className="h-6 w-6 rounded-full border-2 border-forest-green/25 border-t-forest-green motion-safe:animate-spin" />
          </span>
          {/* Keeps the spinner exactly where the disc sits, whatever the row looks like. */}
          <span className={`invisible ${CONTROL_LABEL}${labelCls ? ` ${labelCls}` : ""}`}>Play With Sound</span>
        </span>
      )}
    </PhotoFrame>
  );
}
