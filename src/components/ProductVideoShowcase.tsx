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

  const [first, ...rest] = videos;

  return (
    <section
      id="urun-videolari"
      className="scroll-mt-20 border-b border-theme bg-gradient-to-b from-brand/10 via-surface-deep to-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
          <Film className="h-3.5 w-3.5" />
          Sahne görüntüsü
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
          {productName} videoları
        </h2>
        <video
          src={first}
          controls
          playsInline
          preload="metadata"
          poster={poster}
          className="mt-6 aspect-video w-full rounded-2xl bg-black"
          aria-label={`${productName} video 1`}
        />
        {rest.length > 0 && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {rest.map((src, index) => (
              <video
                key={src}
                src={src}
                controls
                playsInline
                preload="metadata"
                poster={poster}
                className="aspect-video w-full rounded-2xl bg-black"
                aria-label={`${productName} video ${index + 2}`}
              />
            ))}
          </div>
        )}
        <p className="mt-3 text-sm text-ink-muted">
          {videos.map((_, index) => (
            <Link
              key={index}
              href={`/izle/${slug}/${index + 1}`}
              className="mr-4 text-brand hover:underline"
            >
              Video {index + 1} izleme sayfası
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}
