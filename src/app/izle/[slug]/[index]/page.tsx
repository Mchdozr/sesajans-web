import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { products, getProduct } from "@/lib/products";
import { buildMetadata, productVideoJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return products.flatMap((product) =>
    (product.videos ?? []).map((_, index) => ({
      slug: product.slug,
      index: String(index + 1),
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; index: string }>;
}): Promise<Metadata> {
  const { slug, index } = await params;
  const product = getProduct(slug);
  const videoIndex = Number(index) - 1;
  if (!product?.videos?.[videoIndex]) return {};
  return buildMetadata({
    title: `${product.name} video ${index}`,
    description: product.excerpt,
    path: `/izle/${product.slug}/${index}`,
    image: product.image,
  });
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ slug: string; index: string }>;
}) {
  const { slug, index } = await params;
  const product = getProduct(slug);
  const videoIndex = Number(index) - 1;
  const video = product?.videos?.[videoIndex];
  if (!product || !video) notFound();

  const watchPath = `/izle/${product.slug}/${index}`;

  return (
    <>
      <JsonLd
        data={productVideoJsonLd({
          name: product.name,
          description: product.excerpt,
          image: product.image,
          slug: product.slug,
          videos: [video],
          watchPath,
        })}
      />
      <article className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <p className="text-sm text-ink-muted">
          <Link href={`/urunler/${product.slug}`} className="text-brand hover:underline">
            {product.name}
          </Link>
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink">
          {product.name} — video {index}
        </h1>
        <video
          src={video}
          controls
          playsInline
          preload="metadata"
          poster={product.image}
          className="mt-6 aspect-video w-full rounded-2xl bg-black"
        />
        <p className="mt-4 max-w-3xl leading-relaxed text-ink-muted">{product.excerpt}</p>
      </article>
    </>
  );
}
