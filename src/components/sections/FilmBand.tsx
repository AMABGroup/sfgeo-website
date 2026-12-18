import type { CSSProperties } from "react";
import FilmPlayer from "@/components/ui/FilmPlayer";
import Reveal from "@/components/ui/Reveal";
import { FILM_FULL_LABEL, FILM_FULL_LENGTH } from "@/lib/film";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * "Who Is SFGEO?" on the About page: the full film in a vertical frame, and
 * beside it the label, heading, rule and the film's own closing line as a
 * quotation, centred against the frame.
 *
 * - Desktop: two equal columns with a 24 px gap, the same split as the cards
 *   in "Small Team. Serious Standards." above and the third project tile in
 *   "Where We Cut Our Teeth" below. The film sits in the left column and the
 *   text starts on the line those two sections share. The frame is 360 x 640 px.
 * - Phone: label, heading, quotation, then the film, 9:16 and no taller than
 *   72% of the screen so the whole film fits, centred. The extra bottom padding
 *   keeps the player's own control bar clear of the floating call and text
 *   buttons when the band is scrolled to the bottom of the screen.
 * - A captions track for the whole film is offered in the player's controls and
 *   is not shown by default.
 */
export default function FilmBand({ poster, className = "" }: { poster: string; className?: string }) {
  return (
    <section className={`py-14 lg:py-16 max-lg:pb-24 px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 gap-10 items-center lg:grid-cols-2 lg:gap-x-6 ${className}`}>
      <Reveal variant="group" className="lg:col-start-2 lg:row-start-1">
        <p data-fx="rise" className="text-sm uppercase tracking-[0.2em] font-semibold text-forest-green mb-4">
          The Film &middot; {FILM_FULL_LABEL}
        </p>
        <h2 data-fx="rise" style={d(80)} className="font-montserrat font-light tracking-tight text-3xl sm:text-4xl mb-5 text-slate-950">
          Who Is <span className="font-semibold h-bold">SFGEO?</span>
        </h2>
        <div data-fx="line" style={d(200)} className="h-px bg-forest-green w-12 mb-7" />
        <figure data-fx="rise" style={d(160)} className="max-w-[28rem]">
          <blockquote>
            <p className="text-xl text-slate-800 font-light leading-snug">
              &ldquo;We&rsquo;re big enough to handle your project, but we&rsquo;re small enough to care.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-4 text-[11px] uppercase tracking-[0.25em] text-gray-500 font-semibold">Alli Atmar, Principal Engineer</figcaption>
        </figure>
      </Reveal>
      <FilmPlayer
        poster={poster}
        src="/sfgeo-who-is-sfgeo-full-v1.mp4"
        shape="vertical"
        length={FILM_FULL_LENGTH}
        captions={{ src: "/sfgeo-who-is-sfgeo-full-v1.en.vtt", label: "English" }}
        wrapperClassName="w-full mx-auto lg:mx-0 max-lg:max-w-[min(22.5rem,calc(72svh*9/16))] lg:max-w-[22.5rem] lg:col-start-1 lg:row-start-1"
        delay={120}
      />
    </section>
  );
}
