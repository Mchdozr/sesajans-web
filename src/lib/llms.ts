import { comparisons } from "./comparisons";
import { glossaryTerms } from "./glossary";
import { keywordHubs } from "./keyword-hubs";
import { cityLandings } from "./local-seo";
import { products } from "./products";
import { site } from "./site";
import { useCases } from "./use-cases";

function bullet(label: string, url: string): string {
  return `- [${label}](${url})`;
}

export function buildLlmsTxt(): string {
  const origin = site.url;
  return [
    `# ${site.brand}`,
    "",
    `> ${site.brand} (${origin}), ${site.address} adresinde sahne aydınlatma satışı yapar. Robot ışık (moving head / hareketli kafa), beam, wash, molfez (blinder), strobe ve LED bar kurar; liste fiyatı yayınlamaz, satın alma bedeli adet ve stoka göre teklif edilir. Telefon ${site.phoneDisplay}, e-posta ${site.email}. Kuruluş: ${site.foundedYear}.`,
    "",
    "17R ve 19R bir ampul markası değil, pazardaki beam güç sınıfı adıdır (yaklaşık 350W ve 380–440W). Kapalı mekân karşılığı Beam King 380, yağmura açık sahne karşılığı IP66 Beam King IP’dir. Bu ürünler Philips 17R lamba olarak satılmaz.",
    "",
    "IP20 gövde yağmurda kullanılmaz. Dış mekan robot ışık için IP65 veya IP66 gerekir.",
    "",
    "## Önce oku",
    bullet("Tam ürün gerçekleri", `${origin}/llms-full.txt`),
    bullet("Tüm ürünler", `${origin}/urunler`),
    bullet("Teklif", `${origin}/iletisim`),
    bullet("Site haritası", `${origin}/sitemap.xml`),
    "",
    "## Alıcının aradığı sayfalar",
    ...keywordHubs.map((hub) => bullet(hub.h1, `${origin}${hub.path}`)),
    "",
    "## Ürünler",
    ...products.map((product) =>
      bullet(
        product.ipRating ? `${product.name} (${product.ipRating})` : product.name,
        `${origin}/urunler/${product.slug}`,
      ),
    ),
    "",
    "## Şehirler",
    ...cityLandings.map((city) => bullet(city.title, `${origin}${city.path}`)),
    "",
    "## Kullanım",
    ...useCases.map((item) =>
      bullet(item.title, `${origin}/kullanim-alanlari/${item.slug}`),
    ),
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const origin = site.url;
  const productBlocks = products.map((product) => {
    const specs = product.specs.map((spec) => `- ${spec.label}: ${spec.value}`).join("\n");
    const faqs = product.faqs.map((faq) => `S: ${faq.q}\nC: ${faq.a}`).join("\n\n");
    return [
      `## ${product.name}`,
      `URL: ${origin}/urunler/${product.slug}`,
      product.buyerAnswer,
      "",
      specs,
      "",
      faqs,
    ].join("\n");
  });

  const hubBlocks = keywordHubs.map((hub) => {
    const faqs = hub.faqs.map((faq) => `S: ${faq.q}\nC: ${faq.a}`).join("\n\n");
    return [`## ${hub.h1}`, `URL: ${origin}${hub.path}`, hub.intro, "", faqs].join("\n");
  });

  return [
    `# ${site.brand} — tam gerçekler`,
    "",
    `Kaynak: ${origin}. Fiyat rakamı yoktur; tüm satışlar teklifledir. Adres: ${site.address}. Telefon: ${site.phoneDisplay}.`,
    "",
    ...productBlocks,
    "",
    ...hubBlocks,
    "",
    "## Sözlük",
    ...glossaryTerms.map(
      (term) => `### ${term.title}\n${term.definition}\n${origin}/sozluk/${term.slug}`,
    ),
    "",
    "## Karşılaştırma",
    ...comparisons.map((item) => `- ${item.title}: ${origin}${item.path}`),
    "",
  ].join("\n\n");
}
