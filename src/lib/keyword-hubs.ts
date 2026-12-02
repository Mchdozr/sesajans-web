import type { KeywordHubPath } from "./seo-keywords";

export type KeywordHub = {
  path: KeywordHubPath;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  sections: { title: string; body: string; image?: string; imageAlt?: string }[];
  faqs: { q: string; a: string }[];
  keywords: string[];
  productSlugs: string[];
  categorySlugs?: string[];
  relatedBlogSlugs: string[];
  relatedPaths: { label: string; href: string }[];
  bands?: { title: string; text: string; href: string }[];
};

export const keywordHubs: KeywordHub[] = [
  {
    path: "/robot-isik",
    slug: "robot-isik",
    title: "Robot Işık / Moving Head",
    seoTitle: "Robot Işık & Moving Head — Profesyonel Hareketli Kafa",
    seoDescription:
      "Robot ışık (moving head / hareketli kafa) çözümleri: beam, wash, blinder ve LED bar. SESAJANS ile teklif alın, kurulum ve DMX desteği.",
    eyebrow: "Moving Head",
    h1: "Robot Işık (Moving Head) Sistemleri",
    intro:
      "Robot ışık, sektörde moving head veya hareketli kafa olarak da bilinen profesyonel sahne aydınlatma fixture’ıdır. Pan/tilt motorları, renk, gobo ve zoom ile sahne üzerinde dinamik ışık demetleri üretir. SESAJANS; konser, festival, kulüp, düğün ve TV projeleri için beam, wash ve hibrit robot ışık portföyü sunar.",
    heroImage: "/products/beam-king-380/image-04.jpg",
    heroImageAlt: "SESAJANS robot ışık — Beam King 380 moving head",
    sections: [
      {
        title: "Robot ışık nedir?",
        body: "Robot ışık (hareketli kafa), sabit spot’un aksine motorlu pan ve tilt ile ışığı sahne üzerinde yönlendirebilen DMX kontrollü bir ünitedir. Beam modelleri dar ve keskin demet; wash modelleri geniş renk yıkaması; hibrit modeller her iki ihtiyacı bir arada karşılar. Spot moving head arayan kullanıcılar genelde beam veya zoom’lu wash segmentine yönlendirilir.",
        image: "/products/beam-king-ip/image-01.webp",
        imageAlt: "Beam King IP dış mekân robot ışık",
      },
      {
        title: "Hangi robot ışık size uygun?",
        body: "Kapalı kulüp ve küçük sahne için kompakt LED Beam Wash 150; tiyatro ve TV için yüksek CRI Wash 3715; konser ve festival ana truss için Beam King 380 veya IP66 Beam King IP tercih edilir. Dış mekân projelerinde IP65/IP66 koruma zorunludur. Adet ve güç planı için ücretsiz keşif ve teklif sunuyoruz.",
        image: "/products/wash-3715/image-01.jpg",
        imageAlt: "Wash 3715 robot boyama ışık",
      },
      {
        title: "Kurulum ve DMX desteği",
        body: "SESAJANS yalnızca ürün satmaz: truss montajı, DMX adresleme, Art-Net universe planı, konsol programlama ve operatör eğitimi dahil anahtar teslim çözümler sağlar. İstanbul Şişli merkezli stok ile hızlı teslimat ve yerel teknik servis sunulur.",
        image: "/products/led-beam-wash-150/image-01.jpg",
        imageAlt: "LED Beam Wash 150 kompakt moving head",
      },
    ],
    faqs: [
      {
        q: "Robot ışık ile moving head aynı mı?",
        a: "Evet. Türkiye’de yaygın olarak ‘robot ışık’ veya ‘hareketli kafa’ denir; uluslararası terim moving head’dir. Hepsi aynı ürün ailesini ifade eder.",
      },
      {
        q: "Beam mi wash mi almalıyım?",
        a: "Uzun mesafe vurgu ve prizma efekti için beam; sahne/yüz yıkama ve renk için wash. Çoğu profesyonel sahne her iki katmanı birlikte kullanır.",
      },
      {
        q: "Robot ışık fiyatı neye göre değişir?",
        a: "Watt, LED/lamba tipi, IP sınıfı, zoom/gobo/prizma özellikleri ve adet. Güncel fiyat için proje detayınızla teklif alın.",
      },
      {
        q: "17R veya 19R beam ile robot ışık aynı mı?",
        a: "17R ve 19R, pazarda beam güç sınıfı adlarıdır. Beam King 380 (380W, IP20) ve Beam King IP (420W, IP66) bu aramaların sahne karşılığıdır; Philips 17R ampul olarak satılmaz. Karşılaştırma: /beam-sinifi.",
      },
      {
        q: "Kurulum dahil mi?",
        a: "İsteğe bağlıdır. Satış, montaj, DMX programlama ve operatörlü paketler sunuyoruz.",
      },
    ],
    keywords: [
      "robot ışık",
      "moving head",
      "hareketli kafa",
      "robot ışık sistemi",
      "spot moving head",
      "profesyonel robot ışık",
    ],
    productSlugs: [
      "beam-king-380",
      "beam-king-ip",
      "wash-3715",
      "led-beam-wash-150",
      "tornado-ip",
    ],
    categorySlugs: ["moving-head-beam", "moving-head-wash"],
    relatedBlogSlugs: [
      "robot-isik-nasil-secilir",
      "moving-head-fiyat-rehberi",
      "beam-vs-wash-satinalma",
      "moving-head-beam-rehberi",
    ],
    relatedPaths: [
      { label: "Robot ışık fiyat / teklif", href: "/robot-isik-fiyat" },
      { label: "17R / 19R beam sınıfı", href: "/beam-sinifi" },
      { label: "Dış mekan robot ışık", href: "/dis-mekan-robot-isik" },
      { label: "Tüm ürünler", href: "/urunler" },
      { label: "Beam kategorisi", href: "/urunler/kategori/moving-head-beam" },
      { label: "Wash kategorisi", href: "/urunler/kategori/moving-head-wash" },
    ],
  },
  {
    path: "/robot-isik-fiyat",
    slug: "robot-isik-fiyat",
    title: "Robot Işık Fiyatı",
    seoTitle: "Robot Işık Fiyatı & Moving Head Teklif — SESAJANS",
    seoDescription:
      "Robot ışık ve moving head fiyatını etkileyen faktörler. Güncel teklif için SESAJANS’a ulaşın — sabit liste fiyatı yok, proje bazlı teklif.",
    eyebrow: "Fiyat & Teklif",
    h1: "Robot Işık Fiyatı ve Moving Head Teklifi",
    intro:
      "Robot ışık (moving head) fiyatı; güç, optik özellikler, IP koruma ve sipariş adedine göre değişir. SESAJANS sabit online fiyat yayınlamaz: projenize özel güncel fiyat teklifi hazırlarız. Bu sayfa maliyet kalemlerini şeffafça açıklar ve teklif sürecini hızlandırır.",
    heroImage: "/products/beam-king-ip/image-01.webp",
    heroImageAlt: "IP66 beam — robot ışık fiyat teklifi",
    sections: [
      {
        title: "Fiyatı belirleyen başlıca faktörler",
        body: "Işık kaynağı (LED vs discharge), watt çıkışı, beam/wash/hibrit tip, zoom-gobo-prizma seti, IP20/IP65/IP66 koruma, pan infinity ve ağ protokolleri (Art-Net, CRMX) fiyatı etkiler. Dış mekân IP66 üniteler kapalı mekân modellerine göre daha yüksek yatırım gerektirir.",
        image: "/products/beam-king-380/image-05.jpg",
        imageAlt: "Beam King 380 — fiyatı etkileyen optik özellikler",
      },
      {
        title: "Paket örnekleri (yönlendirme)",
        body: "Kulüp paketi: 4–8 kompakt wash/beam. Orta konser: 12–20 beam + wash katmanı + ön hat blinder. Festival: IP65+ beam/blinder/strobe + yedek ünite. Kesin kalem ve adet keşif sonrası netleşir; kiralama seçeneği de sunulur.",
        image: "/products/blinder-800-ip/image-01.jpg",
        imageAlt: "Blinder 800 IP festival paket örneği",
      },
      {
        title: "Teklif nasıl alınır?",
        body: "Mekân tipi, tarih, açık/kapalı alan, tahmini adet ve bütçe bandını paylaşın. 1 iş günü içinde ürün önerisi ve fiyat teklifi ile dönüş yaparız. İstanbul içi keşif çoğu projede ücretsizdir.",
        image: "/products/wash-3715/image-01.jpg",
        imageAlt: "Wash 3715 — teklif sürecinde önerilen ürün",
      },
    ],
    faqs: [
      {
        q: "Sitede ürün fiyatı neden yok?",
        a: "Döviz, stok ve proje konfigürasyonu nedeniyle liste fiyatı yanıltıcı olabilir. Güncel ve doğru teklifi iletişim formundan alırsınız.",
      },
      {
        q: "Moving head fiyat aralığı nedir?",
        a: "Giriş seviyesi LED modeller ile turne sınıfı IP66 beam arasında geniş bir aralık vardır. İhtiyacınıza göre bandı teklifte netleştiririz.",
      },
      {
        q: "Kiralama mı satın alma mı daha uygun?",
        a: "Tek seferlik etkinlikte kiralama; sürekli kullanılan mekânlarda satın alma genelde daha ekonomiktir. Karşılaştırma için bize yazın.",
      },
      {
        q: "Kurulum ücreti fiyata dahil mi?",
        a: "Teklifte ürün, lojistik ve kurulum kalemleri ayrı satırlarda gösterilir; isteğe göre paketlenebilir.",
      },
    ],
    keywords: [
      "robot ışık fiyat",
      "moving head fiyat",
      "robot ışık teklif",
      "sahne aydınlatma fiyat",
      "beam moving head fiyat",
      "moving head satın al",
    ],
    productSlugs: [
      "beam-king-380",
      "beam-king-ip",
      "wash-3715",
      "led-beam-wash-150",
      "blinder-800-ip",
    ],
    relatedBlogSlugs: [
      "moving-head-fiyat-rehberi",
      "sahne-aydinlatma-butce-2026",
      "aydinlatma-kiralama-vs-satinalma",
      "robot-isik-nasil-secilir",
    ],
    relatedPaths: [
      { label: "Robot ışık hub", href: "/robot-isik" },
      { label: "Sahne ışığı fiyatı", href: "/sahne-isigi-fiyat" },
      { label: "İletişim / teklif formu", href: "/iletisim" },
      { label: "Kiralama", href: "/kullanim-alanlari/aydinlatma-kiralama" },
    ],
  },
  {
    path: "/sahne-isigi",
    slug: "sahne-isigi",
    title: "Sahne Işığı",
    seoTitle: "Sahne Işığı & Profesyonel Sahne Aydınlatma — SESAJANS",
    seoDescription:
      "Sahne ışığı sistemleri: moving head, blinder, strobe, LED bar. Konser, tiyatro, düğün ve TV için SESAJANS profesyonel aydınlatma.",
    eyebrow: "Sahne Aydınlatma",
    h1: "Sahne Işığı ve Profesyonel Aydınlatma",
    intro:
      "Sahne ışığı; konser, tiyatro, düğün, fuar ve TV stüdyolarında atmosfer, vurgu ve görünürlük sağlayan profesyonel aydınlatma sistemidir. SESAJANS, beam/wash moving head, blinder-strobe ve LED bar ile uçtan uca sahne aydınlatma çözümleri sunar.",
    heroImage: "/products/strike-pro-ip/image-01.jpg",
    heroImageAlt: "Strike Pro IP ile profesyonel sahne ışığı",
    sections: [
      {
        title: "Sahne ışığı katmanları",
        body: "Profesyonel sahne genelde üç katman kullanır: wash (genel yıkama), beam (vurgu ve efekt), blinder/strobe (ön hat patlama). LED bar ise dekor ve çizgi aydınlatmada tamamlayıcıdır. Doğru denge, seyirci deneyimini ve kamera görüntüsünü belirler.",
        image: "/products/beam-king-380/image-04.jpg",
        imageAlt: "Beam katmanı — sahne vurgu ışığı",
      },
      {
        title: "Kullanım alanları",
        body: "Konser ve festival, gece kulübü, düğün, TV/stüdyo, fuar/lansman, tiyatro, mimari ve stadyum uygulamalarında farklı fixture setleri gerekir. Kullanım alanları sayfalarımızda senaryo bazlı öneriler bulabilirsiniz.",
        image: "/products/diamond-line-1240-eco/image-01.jpg",
        imageAlt: "LED bar — sahne dekor ve çizgi aydınlatma",
      },
      {
        title: "Neden SESAJANS?",
        body: "12+ yıl tecrübe, 500+ proje, Şişli stok, DMX programlama ve satış sonrası destek. Ürün seçiminden sahaya devreye almaya kadar tek muhatap.",
        image: "/products/blinder-400-ip/image-03.jpg",
        imageAlt: "Blinder 400 IP — SESAJANS sahne çözümü",
      },
    ],
    faqs: [
      {
        q: "Sahne ışığı ile sahne aydınlatma aynı mı?",
        a: "Evet; ‘sahne ışığı’ günlük dilde, ‘sahne aydınlatma’ daha kurumsal kullanımda tercih edilir.",
      },
      {
        q: "Küçük salon için ne kadar ekipman gerekir?",
        a: "Salon büyüklüğü, tavan yüksekliği ve etkinlik tipine göre değişir. Ücretsiz keşif ile adet planı çıkarırız.",
      },
      {
        q: "Teklif almak ücretsiz mi?",
        a: "Evet. Ürün önerisi ve fiyat teklifi ücretsizdir.",
      },
    ],
    keywords: [
      "sahne ışığı",
      "sahne aydınlatma",
      "profesyonel sahne ışığı",
      "konser ışığı",
      "sahne ışık sistemi",
      "etkinlik aydınlatma",
    ],
    productSlugs: [
      "beam-king-380",
      "wash-3715",
      "blinder-400-ip",
      "diamond-line-1240-eco",
      "strike-pro-ip",
    ],
    categorySlugs: [
      "moving-head-beam",
      "moving-head-wash",
      "blinder-strobe",
      "led-bar",
    ],
    relatedBlogSlugs: [
      "sahne-aydinlatma-rehberi",
      "profesyonel-sahne-isigi-rehberi",
      "sahne-aydinlatma-butce-2026",
      "konser-aydinlatma-rehberi",
    ],
    relatedPaths: [
      { label: "Robot ışık", href: "/robot-isik" },
      { label: "Kullanım alanları", href: "/kullanim-alanlari" },
      { label: "Tüm ürünler", href: "/urunler" },
    ],
  },
  {
    path: "/molfez",
    slug: "molfez",
    title: "Molfez / Blinder",
    seoTitle: "Molfez (Blinder) Aydınlatma — LED Blinder & Strobe",
    seoDescription:
      "Molfez nedir? LED blinder ve strobe ile sahne önü patlama efekti. Blinder 400/800 IP, Strike Pro IP — SESAJANS teklif.",
    eyebrow: "Blinder & Strobe",
    h1: "Molfez (Blinder) ve Strobe Aydınlatma",
    intro:
      "Molfez, Türkiye sahne sektöründe blinder (seyirci/ön hat kör edici ışık) için yaygın kullanılan jargondur. Yüksek çıkışlı LED blinder ve strobe üniteleri konser, festival ve TV’de ritim vurgusu ve seyirci etkileşimi yaratır. SESAJANS IP65 korumalı Blinder 400/800 IP ve Strike Pro IP çözümleri sunar.",
    heroImage: "/products/blinder-800-ip/image-01.jpg",
    heroImageAlt: "Blinder 800 IP molfez aydınlatma",
    sections: [
      {
        title: "Molfez ile strobe farkı",
        body: "Molfez/blinder genelde geniş field açılı, sıcak veya RGBW güçlü yıkama/patlama efekti verir. Strobe ise yüksek frekanslı flaş ve pixel segment kontrolü ile ritim odaklıdır. Strike Pro IP her iki ihtiyacı tek gövdede birleştirir.",
        image: "/products/strike-pro-ip/image-01.jpg",
        imageAlt: "Strike Pro IP strobe ve wash",
      },
      {
        title: "Kaç adet molfez gerekir?",
        body: "Sahne genişliği ve izleme mesafesine göre 2–4 ünite küçük sahne; 6–12+ ünite büyük festival ön hattı için tipiktir. Blinder 400 kompakt, Blinder 800 büyük mesafe için tercih edilir.",
        image: "/products/blinder-400-ip/image-03.jpg",
        imageAlt: "Blinder 400 IP kompakt molfez",
      },
      {
        title: "Dış mekân kullanımı",
        body: "Açık hava konser ve stadyumda IP65 zorunludur. SESAJANS blinder/strobe portföyünün tamamı dış mekân uyumludur.",
        image: "/products/blinder-800-ip/image-02.jpg",
        imageAlt: "IP65 blinder dış mekân kullanımı",
      },
    ],
    faqs: [
      {
        q: "Molfez ile blinder aynı şey mi?",
        a: "Evet. ‘Molfez’ veya ‘mollfaze’ sektör jargonudur; doğru teknik terim blinder’dır.",
      },
      {
        q: "Molfez fiyatı nasıl alınır?",
        a: "Adet, LED tipi (WW/CW/RGBW) ve kurulum ihtiyacına göre teklif hazırlarız. İletişim formundan yazın.",
      },
      {
        q: "TV çekiminde strobe titreme yapar mı?",
        a: "Strike Pro IP flicker-free PWM ile yayın uyumludur. Çekim frekansına göre ayarlanır.",
      },
    ],
    keywords: [
      "molfez",
      "led molfez",
      "led blinder",
      "blinder aydınlatma",
      "strobe sahne",
      "ip65 blinder",
      "molfez fiyat",
    ],
    productSlugs: ["blinder-400-ip", "blinder-800-ip", "strike-pro-ip"],
    categorySlugs: ["blinder-strobe"],
    relatedBlogSlugs: [
      "blinder-molfez-rehberi",
      "blinder-strobe-rehberi",
      "blinder-vs-strobe-farki",
    ],
    relatedPaths: [
      { label: "Blinder & Strobe kategorisi", href: "/urunler/kategori/blinder-strobe" },
      { label: "Fiyat / teklif", href: "/robot-isik-fiyat" },
      { label: "Karşılaştırma", href: "/karsilastirma" },
    ],
  },
  {
    path: "/dj-aydinlatma",
    slug: "dj-aydinlatma",
    title: "DJ Aydınlatma",
    seoTitle: "DJ Işık & Kulüp Aydınlatma Sistemleri — SESAJANS",
    seoDescription:
      "DJ ışık ve gece kulübü aydınlatma: kompakt moving head, wash, LED bar. Bar, kulüp ve etkinlik paketleri — teklif alın.",
    eyebrow: "DJ & Kulüp",
    h1: "DJ Işık ve Kulüp Aydınlatma",
    intro:
      "DJ ışık sistemleri; bar, gece kulübü ve özel etkinliklerde müzikle senkron atmosfer yaratır. Kompakt robot ışık, zoom wash ve LED bar kombinasyonları düşük tavanlı mekânlarda yüksek etki sağlar. SESAJANS kulüp ve DJ setup’ları için seçim, kurulum ve DMX desteği sunar.",
    heroImage: "/products/led-beam-wash-150/image-01.jpg",
    heroImageAlt: "LED Beam Wash 150 — DJ ve kulüp ışığı",
    sections: [
      {
        title: "DJ / kulüp için doğru fixture",
        body: "LED Beam Wash 150 hafif gövde ve 7°–45° zoom ile kulüp tavınına uygundur. Beam King 380 orta-büyük DJ sahnesinde keskin beam sağlar. Diamond Line LED bar booth ve dekor çizgisi için idealdir.",
        image: "/products/beam-king-380/image-06.jpg",
        imageAlt: "Beam King 380 kulüp beam",
      },
      {
        title: "Ses aktif ve DMX",
        body: "Küçük mekânlarda ses tetiklemeli modlar hızlı kurulum sağlar; profesyonel kulüplerde DMX/konsol kontrolü önerilir. SESAJANS her iki senaryoyu da destekler.",
        image: "/products/led-beam-wash-150/image-02.jpg",
        imageAlt: "LED Beam Wash 150 DMX kontrol",
      },
      {
        title: "Paket ve teklif",
        body: "Booth + dans alanı + bar hattı için adetli paket önerisi hazırlarız. Satın alma veya kısa süreli kiralama seçenekleri mevcuttur.",
        image: "/products/diamond-line-1240-eco/image-01.jpg",
        imageAlt: "Diamond Line LED bar DJ booth dekor",
      },
    ],
    faqs: [
      {
        q: "DJ ışık ile moving head farkı nedir?",
        a: "DJ ışık genel bir ihtiyaç tanımıdır; çözümün büyük kısmı moving head (robot ışık), wash ve efekt ünitelerinden oluşur.",
      },
      {
        q: "Küçük bar için minimum set nedir?",
        a: "Genelde 2–4 kompakt wash/beam + opsiyonel LED bar yeterlidir. Mekân ölçüsüne göre netleştiririz.",
      },
      {
        q: "Kurulum ve programlama yapıyor musunuz?",
        a: "Evet. Montaj, adresleme ve temel show programı dahil paketler sunuyoruz.",
      },
    ],
    keywords: [
      "dj ışık",
      "dj aydınlatma",
      "kulüp aydınlatma",
      "gece kulübü aydınlatma",
      "bar sahne ışığı",
      "dj ışık fiyat",
    ],
    productSlugs: [
      "led-beam-wash-150",
      "beam-king-380",
      "diamond-line-1240-eco",
      "wash-3715",
    ],
    relatedBlogSlugs: [
      "dj-isik-sesajans-rehber",
      "dj-aydinlatma-sesajans-rehber",
      "dj-kulup-isik-sistemi",
      "wash-moving-head-rehberi",
      "robot-isik-nasil-secilir",
    ],
    relatedPaths: [
      { label: "Gece kulübü kullanım alanı", href: "/kullanim-alanlari/gece-kulubu" },
      { label: "Robot ışık", href: "/robot-isik" },
      { label: "Teklif al", href: "/iletisim" },
    ],
  },
  {
    path: "/beam-sinifi",
    slug: "beam-sinifi",
    title: "17R / 19R Beam",
    seoTitle: "17R ve 19R Beam Nedir? 380W Robot Işık Sınıfı",
    seoDescription:
      "17R ve 19R beam moving head ne demek? 350–440W sınıfı ile Beam King 380 ve IP66 Beam King IP karşılaştırması. Fiyat teklifi SESAJANS.",
    eyebrow: "Beam sınıfı",
    h1: "17R ve 19R Beam: 380W Robot Işık Sınıfı",
    intro:
      "Türkiye’de 17R ve 19R, deşarj lambalı beam moving head güç sınıfının pazar adıdır. 17R yaklaşık 350W, 19R yaklaşık 380–440W bandına denk gelir. SESAJANS bu aramaya Beam King 380 (380W, 2°, IP20) ve Beam King IP (420W, 1,7°, IP66) ile karşılık verir. Bu modeller Philips 17R ampul olarak satılmaz; watt, beam açısı ve koruma sınıfı satın alma kararını belirler.",
    heroImage: "/products/beam-king-380/image-04.jpg",
    heroImageAlt: "380W beam sınıfı — Beam King 380",
    sections: [
      {
        title: "17R / 19R araması ne istiyor?",
        body: "Alıcı genelde uzun mesafe ışık kolonu, prizma ve gobo isteyen konser veya kulüp beam’i arar. Karar watt etiketinden çok beam açısı, motor hızı ve mekânın açık ya da kapalı olmasına bağlıdır. Kapalı sahne için 380W Beam King 380; yağmur ve toz için 420W IP66 Beam King IP seçilir.",
        image: "/products/beam-king-ip/image-01.webp",
        imageAlt: "IP66 420W dış mekan beam — Beam King IP",
      },
      {
        title: "Hangi model hangi işe?",
        body: "Kulüp ve salon: Beam King 380, 13,2 kg, 17 DMX kanal. Festival ve arena: Beam King IP, 26 kg, CMY ve pan infinity. Kompakt DJ booth için bu sınıf ağır kalır; LED Beam Wash 150 daha doğrudur. Wash ile alan boyamak ayrı bir katmandır.",
        image: "/products/beam-king-380/image-05.jpg",
        imageAlt: "Beam King 380 optik ve prizma seti",
      },
      {
        title: "Fiyat neden listelenmiyor?",
        body: "17R/19R fiyatı döviz, stok ve adetle değişir. Aynı watt iki farklı IP sınıfında aynı fiyata gelmez. Proje adedini ve mekânı yazın; güncel satın alma teklifi hazırlanır. Kıyas: Beam King 380 ve Beam King IP karşılaştırması.",
        image: "/products/led-beam-wash-150/image-01.jpg",
        imageAlt: "Kompakt alternatif — LED Beam Wash 150",
      },
    ],
    faqs: [
      {
        q: "17R beam kaç watt?",
        a: "Pazar dilinde 17R yaklaşık 350W, 19R yaklaşık 380–440W beam sınıfıdır. Kesin lamba kodu ürün etiketinde ayrıca doğrulanır.",
      },
      {
        q: "Beam King 380 bir 19R mı?",
        a: "380W ve 2° beam ile 19R aramasının kapalı mekân karşılığıdır. Philips 17R/19R deşarj ampulü olduğu anlamına gelmez.",
      },
      {
        q: "Dış mekânda 17R kullanılır mı?",
        a: "IP20 gövde yağmurda kullanılmaz. Açık hava için IP66 Beam King IP seçilir.",
      },
      {
        q: "17R / 19R fiyatı nereden alınır?",
        a: "Liste fiyatı yayınlanmaz. Adet ve mekân bilgisiyle iletişim formundan teklif alınır.",
      },
    ],
    keywords: [
      "17r beam",
      "19r beam",
      "17r moving head",
      "19r moving head fiyat",
      "380w beam",
      "beam robot ışık",
    ],
    productSlugs: ["beam-king-380", "beam-king-ip", "led-beam-wash-150"],
    categorySlugs: ["moving-head-beam"],
    relatedBlogSlugs: [
      "17r-19r-beam-rehberi",
      "beam-robot-isik-sesajans-rehber",
      "moving-head-beam-rehberi",
      "beam-vs-wash-satinalma",
    ],
    relatedPaths: [
      { label: "Beam King 380", href: "/urunler/beam-king-380" },
      { label: "Beam King IP", href: "/urunler/beam-king-ip" },
      { label: "380 vs IP66 karşılaştırma", href: "/karsilastirma/beam-king-380-vs-ip" },
      { label: "7R katalogda yok", href: "/sozluk/7r-beam-nedir" },
      { label: "Robot ışık fiyat", href: "/robot-isik-fiyat" },
    ],
  },
  {
    path: "/dis-mekan-robot-isik",
    slug: "dis-mekan-robot-isik",
    title: "Dış Mekan Robot Işık",
    seoTitle: "Dış Mekan Robot Işık | IP65 ve IP66 Moving Head",
    seoDescription:
      "Yağmurda çalışan dış mekan robot ışık: IP66 beam, IP65 blinder, strobe ve moving bar. Açık hava konser teklifi SESAJANS.",
    eyebrow: "IP65 / IP66",
    h1: "Dış Mekan Robot Işık ve IP66 Moving Head",
    intro:
      "Dış mekan robot ışık, toz ve suya karşı IP65 veya IP66 gövdeli moving head, blinder, strobe ve moving bar demektir. IP20 kulüp robotu yağmurda kullanılmaz. SESAJANS açık hava konser ve festival için Beam King IP (IP66), Blinder 400/800 IP, Strike Pro IP ve Tornado IP sunar. Koruma sınıfı yükseldikçe fiyat artar; güncel teklif proje adedine göredir.",
    heroImage: "/products/beam-king-ip/image-01.webp",
    heroImageAlt: "IP66 dış mekan beam — Beam King IP",
    sections: [
      {
        title: "IP65 ile IP66 farkı",
        body: "IP65 toz geçirmez ve su jeti korumasıdır. IP66 daha güçlü su jetine dayanır. Sahil, festival çayırı ve çatısız truss için IP65 alt sınır, ana beam için IP66 tercih edilir. Tente altı kısa işlerde bile gece yoğuşması IP20 cihazı riske atar.",
        image: "/products/blinder-800-ip/image-01.jpg",
        imageAlt: "IP65 festival blinder — Blinder 800 IP",
      },
      {
        title: "Açık hava paket iskeleti",
        body: "Ana truss: Beam King IP. Ön hat: Blinder 800 IP. Ritim: Strike Pro IP. Hareketli çizgi: Tornado IP. Wash katmanı gerekiyorsa kapalı kontrol odası veya tente planı ayrıca konuşulur. Güç hattı ve kaçak akım rölesi saha keşfinde netleşir.",
        image: "/products/strike-pro-ip/image-01.jpg",
        imageAlt: "IP65 strobe — Strike Pro IP",
      },
      {
        title: "Satın alma kontrol listesi",
        body: "Gövde IP etiketi, konektör kapakları, çalışma sıcaklığı, ağırlık ve truss yükü, yedek ünite. Katalogdaki IP20 Beam King 380 bu sayfanın ürünü değildir. Teklif için şehir, tarih ve tahmini adet yeterlidir.",
        image: "/products/tornado-ip/image-01.jpg",
        imageAlt: "IP65 moving bar — Tornado IP",
      },
    ],
    faqs: [
      {
        q: "Dış mekan moving head yağmurda çalışır mı?",
        a: "IP65 veya IP66 etiketli gövde profesyonel yağmur ve toz koşulları için tasarlanır. IP20 robot ışık dış mekânda kullanılmaz.",
      },
      {
        q: "IP66 beam hangisi?",
        a: "Beam King IP, IP66 magnezyum-alüminyum gövde, 420W ve 1,7° beam açısına sahiptir.",
      },
      {
        q: "Dış mekan robot ışık fiyatı neden daha yüksek?",
        a: "Conta, kaplama, soğutma ve daha ağır gövde maliyeti artırır. Adede göre teklif verilir.",
      },
      {
        q: "Kiralama var mı?",
        a: "Etkinlik tarihi ve stok uygunsa kiralama da teklif edilir. Karşılaştırma: aydınlatma kiralama sayfası.",
      },
    ],
    keywords: [
      "dış mekan robot ışık",
      "ip65 moving head",
      "ip66 beam",
      "açık hava sahne ışığı",
      "yağmurda moving head",
      "dış mekan moving head fiyat",
    ],
    productSlugs: ["beam-king-ip", "blinder-800-ip", "blinder-400-ip", "strike-pro-ip", "tornado-ip"],
    categorySlugs: ["moving-head-beam", "blinder-strobe"],
    relatedBlogSlugs: [
      "ip66-beam-rehberi",
      "ip66-dis-mekan-beam-secimi",
      "ip65-ip66-dis-mekan-fiyat",
    ],
    relatedPaths: [
      { label: "17R / 19R beam sınıfı", href: "/beam-sinifi" },
      { label: "IP koruma sözlüğü", href: "/sozluk/ip-koruma-sinifi-nedir" },
      { label: "Konser kullanım alanı", href: "/kullanim-alanlari/konser-festival" },
      { label: "Teklif al", href: "/iletisim" },
    ],
  },
  {
    path: "/strobe",
    slug: "strobe",
    title: "Strobe Işık",
    seoTitle: "Strobe Işık | Sahne Strobe Fiyat Teklifi",
    seoDescription:
      "Sahne strobe ışık nedir, blinder/molfez’den farkı nedir? IP65 Strike Pro IP. Strobe satın alma teklifi SESAJANS.",
    eyebrow: "Strobe",
    h1: "Strobe Işık: Sahne Ritmi ve Satın Alma",
    intro:
      "Strobe ışık, müziğin vuruşuna kilitlenen çok hızlı beyaz veya renkli flaş üretir. Molfez (blinder) seyirciyi daha uzun süre ve daha geniş açıyla aydınlatır; strobe ritmi keser. SESAJANS’ta bu iş için IP65 Strike Pro IP vardır: strobe ve wash aynı gövdededir, TV çekiminde flicker-free PWM destekler. Strobe fiyatı adet ve IP sınıfına göre teklif edilir.",
    heroImage: "/products/strike-pro-ip/image-01.jpg",
    heroImageAlt: "Sahne strobe — Strike Pro IP",
    sections: [
      {
        title: "Strobe mu, molfez mi?",
        body: "Kısa flaş ve beat için strobe. Seyirci duvarı ve şarkı finali için blinder/molfez. Çoğu konser ikisini birden kullanır: ön hatta Blinder 800 IP, ritimde Strike Pro IP. İkisini tek ürün sanmak yanlış fixture seçtirir.",
        image: "/products/blinder-800-ip/image-01.jpg",
        imageAlt: "Molfez katmanı — Blinder 800 IP",
      },
      {
        title: "TV ve festival notu",
        body: "Yayın kamerası düşük PWM’de bantlanma görür. Strike Pro IP 25 kHz’e kadar PWM ile flicker-free çekime uyumludur. Açık havada IP65 gövde şarttır. Kapalı kulüpte de aynı ünite kullanılır.",
        image: "/products/strike-pro-ip/image-02.jpg",
        imageAlt: "Strike Pro IP strobe wash gövdesi",
      },
      {
        title: "Kaç adet?",
        body: "Küçük sahne 2 ünite, orta konser 4–8, festival ön hat daha fazla blinder ile tamamlanır. Net adet truss genişliği ve seyirci mesafesine göre çıkar. Teklif için sahne enini yazmanız yeter.",
        image: "/products/blinder-400-ip/image-03.jpg",
        imageAlt: "Kompakt blinder — Blinder 400 IP",
      },
    ],
    faqs: [
      {
        q: "Strobe ışık ile molfez aynı mı?",
        a: "Hayır. Strobe hızlı flaştır. Molfez (blinder) daha sürekli ve geniş açılı seyirci ışığıdır.",
      },
      {
        q: "Hangi ürün strobe?",
        a: "Strike Pro IP, strobe + wash 2’si 1 arada IP65 ünitedir.",
      },
      {
        q: "Strobe fiyatı sitede neden yok?",
        a: "Adet ve stok değişir. Güncel teklif iletişim formundan alınır.",
      },
      {
        q: "Dış mekânda strobe kullanılır mı?",
        a: "Strike Pro IP IP65 olduğu için festival ve açık hava sahnede kullanılır.",
      },
    ],
    keywords: [
      "strobe ışık",
      "sahne strobe",
      "led strobe",
      "strobe fiyat",
      "strobe satın al",
      "konser strobe",
    ],
    productSlugs: ["strike-pro-ip", "blinder-800-ip", "blinder-400-ip"],
    categorySlugs: ["blinder-strobe"],
    relatedBlogSlugs: ["strobe-sahne-sesajans-rehber", "blinder-vs-strobe-farki", "blinder-molfez-rehberi"],
    relatedPaths: [
      { label: "Molfez / blinder", href: "/molfez" },
      { label: "Blinder ve strobe farkı", href: "/blog/blinder-vs-strobe-farki" },
      { label: "Strike Pro IP", href: "/urunler/strike-pro-ip" },
      { label: "Teklif al", href: "/iletisim" },
    ],
  },
  {
    path: "/led-bar",
    slug: "led-bar",
    title: "LED Bar",
    seoTitle: "LED Bar Fiyat ve Sahne LED Bar | SESAJANS",
    seoDescription:
      "Sahne ve fuar LED bar: modüler Diamond Line 1240 Eco ve IP65 Tornado IP moving bar. LED bar fiyat teklifi.",
    eyebrow: "LED bar",
    h1: "LED Bar: Sahne, Fuar ve Fiyat Teklifi",
    intro:
      "LED bar, sahne kenarı, fuar standı ve DJ booth boyunca çizgi ışık veren linear fixtures’tır. Sabit modüler hat için Diamond Line 1240 Eco, hareketli ve dış mekân başlar için IP65 Tornado IP kullanılır. LED bar fiyatı uzunluk, baş sayısı ve IP sınıfına göre değişir; liste fiyatı yerine proje teklifi verilir.",
    heroImage: "/products/diamond-line-1240-eco/image-01.jpg",
    heroImageAlt: "Modüler sahne LED bar — Diamond Line 1240 Eco",
    sections: [
      {
        title: "Modüler bar mı, moving bar mı?",
        body: "Fuar ve dekor çizgisinde birleşen Diamond Line yeterlidir. Konserde her başın ayrı pan/tilt yapması gerekiyorsa Tornado IP seçilir. İkisi aynı rafta durmaz: biri çizgi, diğeri hareketli efekt barıdır.",
        image: "/products/tornado-ip/image-01.jpg",
        imageAlt: "5 başlı IP65 moving bar — Tornado IP",
      },
      {
        title: "Nerede işe yarar?",
        body: "Düğün perdesi, fuar stand sırtı, konser zemin efekti ve booth önü. Pixel kontrol isteyen kurulumda Diamond Line modülleri ayrı DMX adresi veya ağ ile sürülür. Dış mekânda Diamond Line önerilmez.",
        image: "/products/diamond-line-1240-eco/image-03.jpg",
        imageAlt: "Diamond Line LED bar sahne çizgisi",
      },
      {
        title: "Teklifte sorulanlar",
        body: "Toplam metre veya baş adedi, iç/dış mekân, truss mu zemin mi, renk RGBW mi. Bu dört bilgi LED bar fiyatını netleştirir. Karşılaştırma sayfasında Diamond Line ve Tornado IP yan yanadır.",
        image: "/products/diamond-line-1240-eco/image-04.jpg",
        imageAlt: "LED bar montaj detayı",
      },
    ],
    faqs: [
      {
        q: "LED bar fiyatı neye göre çıkar?",
        a: "Modül uzunluğu veya baş adedi, IP sınıfı ve kontrol şekli fiyatı belirler. Güncel teklif için ölçü paylaşılır.",
      },
      {
        q: "Dış mekân LED bar hangisi?",
        a: "Tornado IP, IP65 5 başlı moving LED bar’dır. Diamond Line kapalı mekân içindir.",
      },
      {
        q: "Fuar standına hangisi uyar?",
        a: "Diamond Line 1240 Eco modüler yapısı stand genişliğine göre zincirlenir.",
      },
      {
        q: "Moving head yerine LED bar yeter mi?",
        a: "Çizgi ve dekor için evet. Sahneyi dolaşan ışık kolonu için moving head beam ayrıca gerekir.",
      },
    ],
    keywords: [
      "led bar",
      "led bar fiyat",
      "sahne led bar",
      "fuar led bar",
      "moving led bar",
      "led bar satın al",
    ],
    productSlugs: ["diamond-line-1240-eco", "tornado-ip"],
    categorySlugs: ["led-bar"],
    relatedBlogSlugs: ["led-bar-sahne-rehberi"],
    relatedPaths: [
      { label: "LED bar kategorisi", href: "/urunler/kategori/led-bar" },
      { label: "Diamond Line ve Tornado", href: "/karsilastirma/diamond-line-1240-eco-vs-tornado-ip" },
      { label: "Fuar aydınlatma", href: "/kullanim-alanlari/fuar-lansman" },
      { label: "Teklif al", href: "/iletisim" },
    ],
  },
  {
    path: "/sahne-isigi-fiyat",
    slug: "sahne-isigi-fiyat",
    title: "Sahne Işığı Fiyatı",
    seoTitle: "Sahne Işığı Fiyatı | Rakamsız Teklif Rehberi",
    seoDescription:
      "Sahne aydınlatma fiyatı neden listelenmez? Kapalı beam, dış mekan ve wash için hangi ürün, teklif nasıl çıkar. SESAJANS.",
    eyebrow: "Fiyat",
    h1: "Sahne Işığı Fiyatı: Üç Bant, Rakam Yok",
    intro:
      "Sahne ışığı fiyatı watt, IP sınıfı ve adetle değişir. SESAJANS liste fiyatı yayınlamaz. Aşağıdaki üç bant, alıcının aradığı işi doğru ürüne bağlar. Güncel bedel tarih, mekân ve adet yazılınca teklif edilir.",
    heroImage: "/products/wash-3715/image-01.jpg",
    heroImageAlt: "Wash 3715 sahne boyama ışığı",
    sections: [
      {
        title: "Neden tek rakam yok?",
        body: "Aynı 380W gövde IP20 ile IP66 arasında aynı fiyata gelmez. Döviz ve stok da haftalık kayar. Sabit rakam eski teklif gibi okunur. Bu sayfa bandı söyler, bedeli formdan ister.",
      },
    ],
    faqs: [
      {
        q: "Sahne ışığı fiyatı sitede neden yok?",
        a: "Adet, IP sınıfı ve stok bedeli değiştirir. Güncel teklif iletişim formundan çıkar.",
      },
      {
        q: "Kapalı salon ile festival aynı bant mı?",
        a: "Hayır. Kapalı salon IP20 beam veya wash. Festival IP65 veya IP66 ister. İkinci bant daha yüksek yatırım ister.",
      },
      {
        q: "Wash fiyatı beam fiyatı ile aynı mı?",
        a: "Hayır. Wash alan boyar, beam kolon vurur. Wash 3715 ve LED Beam Wash 150 ayrı kalemdir.",
      },
    ],
    keywords: [
      "sahne ışığı fiyat",
      "sahne aydınlatma fiyat",
      "wash fiyat",
      "robot boyama ışık fiyat",
      "sahne ışığı teklif",
    ],
    productSlugs: ["beam-king-380", "beam-king-ip", "wash-3715", "led-beam-wash-150"],
    relatedBlogSlugs: ["moving-head-fiyat-rehberi", "sahne-aydinlatma-butce-2026"],
    relatedPaths: [
      { label: "Robot ışık fiyatı", href: "/robot-isik-fiyat" },
      { label: "17R / 19R beam", href: "/beam-sinifi" },
      { label: "Dış mekan", href: "/dis-mekan-robot-isik" },
      { label: "Teklif al", href: "/iletisim" },
    ],
    bands: [
      {
        title: "Kapalı beam",
        text: "Beam King 380. 380W, 2° beam, IP20. Konser salonu ve kulüp. Yağmurda kullanılmaz.",
        href: "/urunler/beam-king-380",
      },
      {
        title: "Dış mekan",
        text: "Beam King IP. 420W, 1,7° beam, IP66. Festival ve açık hava. Kapalı 380W ile aynı bedel değildir.",
        href: "/urunler/beam-king-ip",
      },
      {
        title: "Wash",
        text: "Wash 3715 sahneyi boyar. LED Beam Wash 150 kompakt DJ ve düğün pistidir. İkisi beam değildir.",
        href: "/urunler/kategori/moving-head-wash",
      },
    ],
  },
];

export function getKeywordHub(slug: string): KeywordHub | undefined {
  return keywordHubs.find((h) => h.slug === slug);
}

export function getKeywordHubByPath(path: string): KeywordHub | undefined {
  return keywordHubs.find((h) => h.path === path);
}
