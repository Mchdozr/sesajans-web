import Link from "next/link";
import { Container } from "@/components/ui/Container";

const paths = [
  { href: "/robot-isik", label: "Robot ışık" },
  { href: "/robot-isik-fiyat", label: "Robot ışık fiyatı" },
  { href: "/beam-sinifi", label: "17R / 19R beam" },
  { href: "/dis-mekan-robot-isik", label: "Dış mekan robot ışık" },
  { href: "/molfez", label: "Molfez" },
  { href: "/strobe", label: "Strobe" },
  { href: "/led-bar", label: "LED bar fiyat" },
  { href: "/dj-aydinlatma", label: "DJ ışık" },
  { href: "/kullanim-alanlari/dugun-etkinlik", label: "Düğün sahne ışığı" },
  { href: "/kullanim-alanlari/aydinlatma-kiralama", label: "Kiralama" },
  { href: "/istanbul-sahne-aydinlatma", label: "İstanbul" },
] as const;

export function BuyerIntent() {
  return (
    <section className="border-b border-theme bg-surface-deep/40">
      <Container className="py-10">
        <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
          Satın almadan önce bakılan başlıklar
        </h2>
        <p className="geo-answer mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          SESAJANS robot ışık, beam, wash, molfez, strobe ve LED bar satar. Sitede
          liste fiyatı yoktur; güncel satın alma bedeli adet ve mekâna göre teklif
          edilir. Aradığınız ürün sınıfını seçin.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {paths.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex rounded-full border border-theme bg-surface px-3 py-1.5 text-sm text-ink hover:border-brand hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
