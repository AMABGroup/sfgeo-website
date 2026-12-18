import type { CSSProperties } from "react";
import FilmPlayer from "@/components/ui/FilmPlayer";
import Reveal from "@/components/ui/Reveal";
import { FILM_LENGTH } from "@/lib/film";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * "Who Is SFGEO?" as a white band on the About page: the square film on the
 * left; the label, heading, rule and the film's own closing line, as a
 * quotation, in the column to its right, centred against the film. The text
 * column is columns 8 to 12 of 12, the photograph column in "Built On Direct
 * Access." Phones read label, heading, quotation, film.
 */
export default function FilmBand({ poster, className = "" }: { poster: string; className?: string }) {
  return (
    <section className={`py-14 lg:py-16 px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 gap-10 items-center lg:grid-cols-12 lg:gap-x-16 ${className}`}>
      <Reveal variant="group" className="lg:col-start-8 lg:col-span-5 lg:row-start-1">
        <p data-fx="rise" className="text-sm uppercase tracking-[0.2em] font-semibold text-forest-green mb-4">
          The Film &middot; {FILM_LENGTH}
        </p>
        <h2 data-fx="rise" style={d(80)} className="font-montserrat font-light tracking-tight text-3xl sm:text-4xl mb-5 text-slate-950">
          Who Is <span className="font-semibold h-bold">SFGEO?</span>
        </h2>
        <div data-fx="line" style={d(200)} className="h-px bg-forest-green w-12 mb-7" />
        <figure data-fx="rise" style={d(160)}>
          <blockquote>
            <p className="text-xl text-slate-800 font-light leading-snug">
              &ldquo;We&rsquo;re big enough to handle your project, but we&rsquo;re small enough to care.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-4 text-[11px] uppercase tracking-[0.25em] text-gray-500 font-semibold">Alli Atmar, Principal Engineer</figcaption>
        </figure>
      </Reveal>
      <FilmPlayer poster={poster} wrapperClassName="w-full max-w-[30rem] mx-auto lg:mx-0 lg:col-span-5 lg:col-start-1 lg:row-start-1" delay={120} />
    </section>
  );
}
