import Link from "next/link";
import { Container } from "@/components/ui/Container";

const cues = [
  {
    href: "/robot-isik",
    label: "Robot ışık",
    note: "Moving head ve hareketli kafa aynı üründür. Beam kolon, wash alan boyar.",
  },
  {
    href: "/robot-isik-fiyat",
    label: "Robot ışık fiyatı",
    note: "Liste fiyatı yok. Watt, IP sınıfı ve adet teklifi belirler.",
  },
  {
    href: "/beam-sinifi",
    label: "17R / 19R beam",
    note: "350–440W sınıfı. Kapalı sahne Beam King 380, yağmur Beam King IP.",
  },
  {
    href: "/dis-mekan-robot-isik",
    label: "Dış mekan",
    note: "Yağmur için IP65 veya IP66 gerekir. IP20 gövde dışarı çıkmaz.",
  },
  {
    href: "/molfez",
    label: "Molfez",
    note: "Blinder’ın sahne adıdır. Geniş seyirci ışığıdır, strobe değildir.",
  },
  {
    href: "/strobe",
    label: "Strobe",
    note: "Kısa flaş. Strike Pro IP hem strobe hem wash, gövde IP65.",
  },
  {
    href: "/led-bar",
    label: "LED bar",
    note: "Çizgi için Diamond Line. Açık havada hareketli bar Tornado IP.",
  },
  {
    href: "/dj-aydinlatma",
    label: "DJ ışık",
    note: "Kompakt LED Beam Wash 150, 7°–45° zoom, yaklaşık 6 kg.",
  },
  {
    href: "/kullanim-alanlari/dugun-etkinlik",
    label: "Düğün sahnesi",
    note: "Salon için wash, LED bar ve kompakt robot. Ölçüyle teklif.",
  },
  {
    href: "/kullanim-alanlari/aydinlatma-kiralama",
    label: "Kiralama",
    note: "Tek gece kiralanır. Her hafta kullanılan mekânda satın alma daha doğru.",
  },
  {
    href: "/istanbul-sahne-aydinlatma",
    label: "İstanbul",
    note: "Ofis Şişli’de. Keşif ve stok teslimatı buradan planlanır.",
  },
  {
    href: "/iletisim",
    label: "Teklif",
    note: "Tarih, mekân ve tahmini adet yeter. Güncel bedel buna göre yazılır.",
  },
] as const;

export function BuyerIntent() {
  return (
    <section className="relative overflow-hidden border-b border-theme">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-brand to-transparent"
        aria-hidden
      />
      <Container className="relative py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Işık planı
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            Satın almadan önce bakılan başlıklar
          </h2>
          <p className="geo-answer mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            SESAJANS, Şişli / İstanbul merkezli sahne aydınlatma satıcısıdır. Robot ışık,
            beam, wash, molfez, strobe ve LED bar için liste fiyatı yayınlamaz; bedel adet
            ve mekâna göre teklif edilir.
          </p>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {cues.map((cue, index) => (
            <li key={cue.href}>
              <Link
                href={cue.href}
                className="group flex h-full gap-4 rounded-2xl border border-theme bg-surface-elevated/80 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_12px_40px_-18px_rgba(244,111,44,0.55)]"
              >
                <span className="font-display text-lg font-bold tabular-nums text-brand/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-base font-bold text-ink group-hover:text-brand">
                    {cue.label}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
                    {cue.note}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
