import { Play } from "lucide-react";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import film from "@/assets/brand-film.mp4.asset.json";
import poster from "@/assets/bundle-cover-poster.jpg.asset.json";

export type BrandFilmHandle = { play: () => void };

/** Brand film player for the top of the Home page: starts on click, with sound. */
export const BrandFilm = forwardRef<BrandFilmHandle>(function BrandFilm(_, ref) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.scrollIntoView({ behavior: "smooth", block: "center" });
    void video.play();
  };

  useImperativeHandle(ref, () => ({ play }));

  return (
    <div className="relative overflow-hidden rounded-2xl bg-surface-deep shadow-[0_40px_120px_-40px_var(--glow-gold)] ring-1 ring-primary/40">
      <video
        ref={videoRef}
        controls={started}
        playsInline
        preload="metadata"
        poster={poster.url}
        width={512}
        height={288}
        className="block aspect-video h-auto w-full object-cover"
        onPlay={() => setStarted(true)}
      >
        <source src={film.url} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label="Play the brand film"
          className="group absolute inset-0 grid place-items-center bg-surface-deep/35 transition-colors duration-500 hover:bg-surface-deep/10"
        >
          <span className="relative grid size-20 place-items-center">
            <span className="animate-pulse-ring absolute inset-0 rounded-full border border-primary" />
            <span className="grid size-20 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-primary-foreground shadow-[0_0_40px_var(--glow-gold)] transition-transform duration-500 group-hover:scale-110">
              <Play className="ml-1 size-7 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
});
