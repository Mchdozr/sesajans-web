import type { Metadata } from "next";
import { products } from "./products";
import { site } from "./site";

type SeoInput = {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
};

export function buildMetadata({
  title,
  description = site.description,
  path = "/",
  image = "/brand/logo-on-brand.png",
  keywords = [],
}: SeoInput): Metadata {
  const url = `${site.url}${path}`;
  const ogImage = image?.trim() ? image : "/brand/logo-on-brand.png";
  const isBrandLogo = ogImage.includes("logo-on-brand") || ogImage.includes("favicon-512");
  const verification = process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined;

  return {
    title,
    description,
    applicationName: site.brand,
    keywords: keywords.length ? keywords : undefined,
    alternates: {
      canonical: url,
      languages: {
        "tr-TR": url,
        "x-default": url,
      },
      types: {
        "application/rss+xml": `${site.url}/feed.xml`,
        "text/plain": `${site.url}/llms.txt`,
      },
    },
    verification,
    openGraph: {
      title,
      description,
      url,
      siteName: site.brand,
      locale: "tr_TR",
      type: "website",
      images: [
        {
          url: ogImage,
          width: isBrandLogo ? 500 : 1200,
          height: isBrandLogo ? 500 : 630,
          alt: `${site.brand} Logo`,
        },
      ],
    },
    twitter: {
      card: isBrandLogo ? "summary" : "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const brandLogoSquare = "/brand/logo-on-brand.png";
const brandLogoSquareUrl = `${site.url}${brandLogoSquare}`;

const brandLogoImageObject = {
  "@type": "ImageObject" as const,
  url: brandLogoSquareUrl,
  width: 500,
  height: 500,
  contentUrl: brandLogoSquareUrl,
  caption: `${site.brand} Logo`,
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.brand,
  alternateName: site.name,
  url: site.url,
  logo: brandLogoImageObject,
  image: brandLogoSquareUrl,
  description: site.description,
  slogan: site.slogan,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.foundedYear),
  sameAs: [site.social.instagram, site.social.linkedin, site.social.youtube],
  knowsAbout: [
    "Profesyonel sahne aydınlatma",
    "Moving head robot ışık satın alma",
    "Hareketli kafa beam ve wash",
    "Beam robot ışık",
    "Robot boyama ışık (wash moving head)",
    "LED blinder ve molfez satın alma",
    "Strobe sahne aydınlatması",
    "Blinder molfez ve strobe",
    "LED bar sahne aydınlatması",
    "Konser ve festival aydınlatma",
    "DJ ve gece kulübü aydınlatma",
    "DJ ışık ve kulüp aydınlatma satın alma",
    "DMX512 aydınlatma sistemleri",
    "Sahne aydınlatma proje teklifi",
    "Profesyonel sahne ışığı üretici tedarik",
    "17R ve 19R sınıfı beam moving head",
    "Dış mekan IP65 ve IP66 robot ışık",
    "Strobe ışık satın alma",
    "LED bar fiyat teklifi",
    "Düğün salonu sahne ışığı",
    "Sahne aydınlatma kiralama ve satın alma",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone,
    email: site.email,
    contactType: "sales",
    availableLanguage: ["Turkish", "English"],
    areaServed: "TR",
    url: `${site.url}/iletisim`,
  },
  areaServed: [
    { "@type": "Country", name: "Türkiye" },
    { "@type": "City", name: "İstanbul" },
    { "@type": "City", name: "Ankara" },
    { "@type": "City", name: "İzmir" },
    { "@type": "City", name: "Antalya" },
    { "@type": "City", name: "Bursa" },
    { "@type": "City", name: "Adana" },
    { "@type": "City", name: "Gaziantep" },
    { "@type": "City", name: "Kocaeli" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${site.brand} profesyonel sahne aydınlatma ürün kataloğu`,
    url: `${site.url}/urunler`,
    itemListElement: products.map((product, index) => ({
      "@type": "Offer",
      position: index + 1,
      url: `${site.url}/urunler/${product.slug}`,
      itemOffered: {
        "@type": "Product",
        name: product.name,
        url: `${site.url}/urunler/${product.slug}`,
      },
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: site.brand },
    })),
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.addressLine,
    addressLocality: site.addressDistrict,
    addressRegion: site.addressCity,
    postalCode: site.postalCode,
    addressCountry: "TR",
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${site.url}/#localbusiness`,
  parentOrganization: { "@id": `${site.url}/#organization` },
  name: site.brand,
  alternateName: site.name,
  url: site.url,
  image: brandLogoSquareUrl,
  logo: brandLogoImageObject,
  description: site.description,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.foundedYear),
  priceRange: "$$",
  hasMap: site.addressUrl,
  areaServed: organizationJsonLd.areaServed,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.addressLine,
    addressLocality: site.addressDistrict,
    addressRegion: site.addressCity,
    postalCode: site.postalCode,
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.0602,
    longitude: 28.9877,
  },
  openingHoursSpecification: site.openingHours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...slot.days],
    opens: slot.opens,
    closes: slot.closes,
  })),
  sameAs: [site.social.instagram, site.social.linkedin, site.social.youtube],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.brand,
  alternateName: site.name,
  url: site.url,
  inLanguage: "tr-TR",
  publisher: {
    "@type": "Organization",
    name: site.brand,
    logo: brandLogoImageObject,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${site.url}/ara?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export function webPageJsonLd(page: { title: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: `${site.url}${page.path}`,
    inLanguage: "tr-TR",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".geo-answer", "h1"],
    },
  };
}

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: ReadonlyArray<{ readonly q: string; readonly a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  image: string;
  slug: string;
  category?: string;
  keywords?: string[];
  specs?: ReadonlyArray<{ label: string; value: string }>;
}) {
  const about =
    product.keywords?.map((name) => ({ "@type": "Thing" as const, name })) ?? [];
  const additionalProperty =
    product.specs?.map((spec) => ({
      "@type": "PropertyValue" as const,
      name: spec.label,
      value: spec.value,
    })) ?? [];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${site.url}/urunler/${product.slug}#product`,
    name: product.name,
    description: product.description,
    image: `${site.url}${product.image}`,
    sku: product.slug,
    mpn: product.slug,
    brand: { "@id": `${site.url}/#organization`, name: site.brand },
    category: product.category,
    ...(additionalProperty.length ? { additionalProperty } : {}),
    ...(about.length ? { about } : {}),
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Konser, festival, kulüp, TV stüdyosu ve kurumsal etkinlik prodüktörleri",
    },
    url: `${site.url}/urunler/${product.slug}`,
    offers: {
      "@type": "Offer",
      url: `${site.url}/urunler/${product.slug}`,
      priceCurrency: "TRY",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: site.brand },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "TRY",
        valueAddedTaxIncluded: true,
        description:
          "Proje ve adet bazlı satın alma teklifi. Güncel fiyat için iletişim formu veya WhatsApp.",
      },
      potentialAction: {
        "@type": "BuyAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${site.url}/iletisim`,
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        name: "Satın alma ve proje teklifi talebi",
      },
    },
  };
}

export function productItemListJsonLd(
  items: ReadonlyArray<{ name: string; slug: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.brand} profesyonel sahne aydınlatma ürünleri`,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: `${site.url}/urunler/${item.slug}`,
    })),
  };
}

const videoDurationSeconds: Record<string, number> = {
  "/products/beam-king-380/video-01.mp4": 21,
  "/products/beam-king-380/video-02.mp4": 32,
  "/products/beam-king-380/video-03.mp4": 17,
  "/products/diamond-line-1240-eco/video-02.mp4": 24,
};

const videoUploadDate = "2026-10-19";

export function productVideoJsonLd(product: {
  name: string;
  description: string;
  image: string;
  slug: string;
  videos: string[];
}) {
  return product.videos.map((video, i) => {
    const seconds = videoDurationSeconds[video];
    return {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: product.videos.length > 1 ? `${product.name} — video ${i + 1}` : product.name,
      description: product.description,
      contentUrl: `${site.url}${video}`,
      embedUrl: `${site.url}/urunler/${product.slug}`,
      thumbnailUrl: `${site.url}${product.image}`,
      uploadDate: videoUploadDate,
      ...(seconds ? { duration: `PT${seconds}S` } : {}),
      publisher: {
        "@type": "Organization",
        name: site.brand,
        logo: brandLogoImageObject,
      },
    };
  });
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  slug: string;
  date: string;
  dateModified?: string;
  image?: string;
  wordCount?: number;
  articleSection?: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    inLanguage: "tr-TR",
    datePublished: article.date,
    ...(article.dateModified ? { dateModified: article.dateModified } : {}),
    ...(article.wordCount ? { wordCount: article.wordCount } : {}),
    ...(article.articleSection ? { articleSection: article.articleSection } : {}),
    ...(article.keywords?.length
      ? {
          keywords: article.keywords.join(", "),
          about: article.keywords.map((name) => ({
            "@type": "Thing" as const,
            name,
          })),
        }
      : {}),
    author: { "@type": "Organization", name: site.brand },
    publisher: {
      "@type": "Organization",
      name: site.brand,
      logo: brandLogoImageObject,
    },
    image: article.image ? `${site.url}${article.image}` : brandLogoSquareUrl,
    mainEntityOfPage: `${site.url}/blog/${article.slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: site.brand,
      url: site.url,
    },
    potentialAction: {
      "@type": "BuyAction",
      name: "Satın alma ve proje teklifi talebi",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/iletisim`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
    },
  };
}

export function definedTermJsonLd(term: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.name,
    description: term.description,
    url: `${site.url}/sozluk/${term.slug}`,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Aydınlatma Sözlüğü",
      url: `${site.url}/sozluk`,
    },
  };
}

export function projectJsonLd(project: {
  title: string;
  description: string;
  slug: string;
  image: string;
  location: string;
  dateCreated?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: `${site.url}${project.image}`,
    url: `${site.url}/projeler/${project.slug}`,
    locationCreated: project.location,
    creator: { "@type": "Organization", name: site.brand },
    ...(project.dateCreated ? { dateCreated: project.dateCreated } : {}),
  };
}

export function comparisonJsonLd(comparison: {
  title: string;
  description: string;
  path: string;
  productNames: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: comparison.title,
    description: comparison.description,
    url: `${site.url}${comparison.path}`,
    about: comparison.productNames.map((name) => ({
      "@type": "Product",
      name,
    })),
  };
}
