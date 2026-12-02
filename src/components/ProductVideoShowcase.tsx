import Link from "next/link";
import { Film } from "lucide-react";

type ProductVideoShowcaseProps = {
  slug: string;
  videos: string[];
  productName: string;
  poster?: string;
};

export function ProductVideoShowcase({
  slug,
  videos,
  productName,
  poster,
}: ProductVideoShowcaseProps) {
  if (!videos.length) return null;

  const gridClassName =
    videos.length >= 3
      ? "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      : videos.length === 2
        ? "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        : "mt-4 grid grid-cols-1 gap-3";

  return (
    <section
      id="urun-videolari"
      className="scroll-mt-20 border-b border-theme bg-gradient-to-b from-brand/10 via-surface-deep to-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
          <Film className="h-3.5 w-3.5" />
          Sahne görüntüsü
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
          {productName} videoları
        </h2>
        <div className={gridClassName}>
          {videos.map((src, index) => (
            <div key={src} className="min-w-0">
              <video
                src={src}
                controls
                playsInline
                preload="metadata"
                poster={poster}
                className="aspect-video w-full rounded-xl bg-black"
                aria-label={`${productName} video ${index + 1}`}
              />
              <Link
                href={`/izle/${slug}/${index + 1}`}
                className="mt-1 inline-block text-xs text-brand hover:underline"
              >
                Video {index + 1}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
