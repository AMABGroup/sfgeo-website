import type { CSSProperties } from "react";
import FilmPlayer from "@/components/ui/FilmPlayer";
import Reveal from "@/components/ui/Reveal";
import { FILM_SHORT_LENGTH, FILM_TITLE } from "@/lib/film";

/**
 * The 25 second "Who Is SFGEO?" cut, with no lettering on the picture, as the
 * service pages show it: an upright frame with its length centred under it.
 *
 * - From lg up the frame is 22.5 rem wide (360 x 640 px) and the page's grid
 *   places it.
 * - Below lg it is centred and no taller than 54% of the screen, so on a phone
 *   the film, its label and the section heading under it share one screen. A
 *   plain 22.5 rem cap comes first for browsers without svh. (About shows the
 *   full film larger, in FilmBand.)
 * - Captions are offered in the player's own controls and are off by default.
 */
export default function ShortFilm({ poster, className = "" }: { poster: string; className?: string }) {
  return (
    <Reveal variant="group" className={className}>
      <figure className="mx-auto w-full max-lg:max-w-[22.5rem] max-lg:max-w-[min(22.5rem,calc(54svh*9/16))] lg:mx-0 lg:max-w-[22.5rem]">
        <FilmPlayer
          poster={poster}
          src="/sfgeo-who-is-sfgeo-notext-v1.mp4"
          shape="vertical"
          length={FILM_SHORT_LENGTH}
          captions={{ src: "/sfgeo-who-is-sfgeo-notext-v1.en.vtt", label: "English" }}
        />
        <figcaption data-fx="rise" style={{ "--d": "240ms" } as CSSProperties} className="mt-5 text-[11px] uppercase tracking-[0.25em] text-gray-500 font-semibold text-center">
          {FILM_TITLE}{` · ${FILM_SHORT_LENGTH}`}
        </figcaption>
      </figure>
    </Reveal>
  );
}
