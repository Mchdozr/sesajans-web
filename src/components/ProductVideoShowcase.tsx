import Link from "next/link";
import Image from "next/image";
import { Film, Play } from "lucide-react";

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
  if (!videos.length || !poster) return null;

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
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {videos.map((src, index) => (
            <Link
              key={src}
              href={`/izle/${slug}/${index + 1}`}
              className="group relative overflow-hidden rounded-2xl border border-theme"
            >
              <span className="relative block aspect-video">
                <Image
                  src={poster}
                  alt={`${productName} video ${index + 1}`}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 360px"
                />
              </span>
              <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                  <Play className="h-5 w-5 fill-current" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-sm font-semibold text-white">
                Video {index + 1}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
