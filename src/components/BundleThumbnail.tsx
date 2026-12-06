import { Play } from "lucide-react";
import { useRef, useState } from "react";
import bundleVideo from "@/assets/bundle-cover.mp4.asset.json";
import bundlePoster from "@/assets/bundle-cover-poster.jpg.asset.json";

/**
 * Animated product bundle cover: loops silently on its own with a play button
 * over it. A click fades the cover out and plays the YouTube video.
 */
const EMBED_URL = "https://www.youtube.com/embed/bfbyXmSb2IY?autoplay=1&rel=0";

export function BundleThumbnail() {
  const coverRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    coverRef.current?.pause();
  };

  return (
    <div className="group relative aspect-video w-full max-w-[600px] overflow-hidden rounded-xl bg-surface-deep shadow-[0_30px_80px_-30px_var(--glow-gold)] ring-1 ring-primary/30 transition-all duration-500 hover:ring-primary/70">
      {started && (
        <iframe
          src={EMBED_URL}
          title="Product Bundle video"
          width={1337}
          height={752}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      )}
      <button
        type="button"
        onClick={start}
        disabled={started}
        aria-label="Play the Product Bundle video"
        className={`absolute inset-0 block cursor-pointer transition-opacity duration-700 ease-out ${
          started ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <video
          ref={coverRef}
          autoPlay
          muted
          loop
          playsInline
          poster={bundlePoster.url}
          width={512}
          height={288}
          className="block size-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        >
          <source src={bundleVideo.url} type="video/mp4" />
        </video>
        <span className="absolute inset-0 grid place-items-center">
          <span className="relative grid size-16 place-items-center">
            <span className="animate-pulse-ring absolute inset-0 rounded-full border border-primary/70" />
            <span className="grid size-16 place-items-center rounded-full bg-surface-deep/55 text-gold-bright ring-1 ring-primary/60 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
              <Play className="ml-1 size-6 fill-current" />
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
