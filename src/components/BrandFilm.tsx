import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export type BrandFilmHandle = { play: () => void };

const EMBED_URL = "https://www.youtube.com/embed/bfbyXmSb2IY";

/** Brand film at the top of the Home page: the YouTube video, embedded. */
export const BrandFilm = forwardRef<BrandFilmHandle>(function BrandFilm(_, ref) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [autoplay, setAutoplay] = useState(false);

  useImperativeHandle(ref, () => ({
    play: () => {
      setAutoplay(true);
      frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    },
  }));

  return (
    <div className="relative overflow-hidden rounded-2xl bg-surface-deep shadow-[0_40px_120px_-40px_var(--glow-gold)] ring-1 ring-primary/40">
      <iframe
        ref={frameRef}
        src={autoplay ? `${EMBED_URL}?autoplay=1` : EMBED_URL}
        title="The Genius Detox™ brand film"
        width={1337}
        height={752}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block aspect-video h-auto w-full border-0"
      />
    </div>
  );
});
