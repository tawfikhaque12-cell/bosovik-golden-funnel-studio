import bundleVideo from "@/assets/bundle-cover.mp4.asset.json";
import bundlePoster from "@/assets/bundle-cover-poster.jpg.asset.json";
import { CHECKOUT_URL } from "@/lib/links";

/**
 * Animated product bundle cover: plays on its own, silently, in a loop, with no
 * controls, and the whole thumbnail links to the product page in the same tab.
 */
export function BundleThumbnail() {
  return (
    <a
      href={CHECKOUT_URL}
      aria-label="Product Bundle Preview — open the product bundle page"
      className="group block w-full max-w-[600px] cursor-pointer overflow-hidden rounded-xl no-underline shadow-[0_30px_80px_-30px_var(--glow-gold)] ring-1 ring-primary/30 transition-all duration-500 hover:-translate-y-1.5 hover:ring-primary/70"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={bundlePoster.url}
        width={512}
        height={288}
        className="block aspect-video h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
      >
        <source src={bundleVideo.url} type="video/mp4" />
      </video>
    </a>
  );
}
