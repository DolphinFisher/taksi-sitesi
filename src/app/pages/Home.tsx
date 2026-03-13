import { motion } from "motion/react";
import { Phone, ShieldCheck, Clock, MapPin, ChevronDown } from "lucide-react";
import { Testimonials } from "../components/Testimonials";
import { SEOHead } from "../components/SEOHead";
import { useState } from "react";

const taxiFront = "https://images.unsplash.com/photo-1628173491953-2da9e9841ec4?auto=format&fit=crop&q=80&w=600";
const taxiBack = "https://images.unsplash.com/photo-1628173491953-2da9e9841ec4?auto=format&fit=crop&q=80&w=600";

export function MapComponent() {
  return (
    <div
      className="relative w-full h-[450px] md:h-[520px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-gray-700"
      role="region"
      aria-label="Bartın Birlik Durak Taksi harita konumu"
    >
      <iframe
        title="Bartın Birlik Durak Taksi Konumu - Google Maps"
        src="https://www.google.com/maps?q=Bart%C4%B1n+Birlik+Durak+Taksi&output=embed&z=16"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
        aria-label="Bartın Birlik Durak Taksi Google Maps"
      />
      <div className="absolute bottom-5 left-5 right-5 md:left-auto md:right-5 md:w-72 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center flex-shrink-0" aria-hidden="true">
            <MapPin className="h-5 w-5 text-black" />
          </div>
          <div>
            <p className="font-black text-gray-900 dark:text-white text-sm">Birlik Durak Taksi</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Bartın Merkez · 7/24 Hizmet</p>
          </div>
        </div>
        <a
          href="https://maps.app.goo.gl/PapWLhNYxNX82Lyn7"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 w-full bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-bold py-2 rounded-xl transition-colors"
          aria-label="Bartın Birlik Durak Taksiyi Google Maps'te aç"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" /> Google Maps'te Aç
        </a>
      </div>
    </div>
  );
}

const faqItems = [
  {
    question: "Bartın taksi telefon numarası nedir?",
    answer: "Bartın Taksi'nin telefon numarası 0532 178 34 01'dir. Cihan ile 7/24 iletişime geçebilirsiniz."
  },
  {
    question: "Bartın'dan Ankara'ya transfer ne kadar sürer?",
    answer: "Bartın'dan Ankara'ya transfer yaklaşık 3-3.5 saat sürmektedir. Önceden rezervasyon yaptırmanızı tavsiye ederiz."
  },
  {
    question: "Bartın taksi 7/24 hizmet veriyor mu?",
    answer: "Evet, Bartın Taksi gece gündüz 7/24 hizmet vermektedir. İstediğiniz saatte 0532 178 34 01 numarasını arayabilirsiniz."
  },
  {
    question: "Amasra'ya Bartın taksiyle gidebilir miyim?",
    answer: "Evet, Bartın merkezden Amasra ve İnkumu'ya taksi hizmeti verilmektedir. 0532 178 34 01 numarasını arayarak rezervasyon yaptırabilirsiniz."
  },
  {
    question: "Bartın Birlik Durak Taksi nerede?",
    answer: "Ana durağımız Bartın Birlik Durak Taksi'dir. Telefon veya WhatsApp ile bizi arayarak bulunduğunuz konuma gelebiliriz."
  },
  {
    question: "Bartın taksi WhatsApp ile çağrılabilir mi?",
    answer: "Evet, WhatsApp üzerinden +90 532 178 34 01 numarasına mesaj atarak da taksi çağırabilirsiniz."
  }
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden"
      itemScope
      itemType="https://schema.org/Question"
    >
      <button
        className="w-full flex items-center justify-between p-6 text-left bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="font-bold text-gray-900 dark:text-white pr-4" itemProp="name">
          {question}
        </span>
        <ChevronDown
          className={`h-5 w-5 text-yellow-500 flex-shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          id={`faq-answer-${index}`}
          className="px-6 pb-6 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 leading-relaxed"
          itemScope
          itemType="https://schema.org/Answer"
          itemProp="acceptedAnswer"
        >
          <p itemProp="text">{answer}</p>
        </div>
      )}
    </div>
  );
}

export function Home() {
  return (
    <main className="pb-20 font-sans selection:bg-yellow-200 selection:text-black">
      {/* SEO Head – injects all meta tags, structured data etc. */}
      <SEOHead />

      {/* ── Hero Section ────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        aria-label="Bartın Taksi Ana Sayfa"
      >
        {/* Full-bleed background photo */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1763872811028-5e34f3e42dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjB0YXhpJTIwbmlnaHQlMjBjaXR5JTIwcm9hZHxlbnwxfHx8fDE3NzI0OTAyODB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Bartın gece şehir manzarası - Bartın Taksi hizmet bölgesi"
            className="w-full h-full object-cover"
            loading="eager"
            width="1920"
            height="1080"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-24 pb-16">
          <div className="max-w-3xl mx-auto lg:mx-0 lg:ml-[5%]">
            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-sm text-yellow-300 border border-yellow-400/40 px-4 py-2 rounded-full text-sm mb-8"
              aria-label="Aktif hizmet durumu"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-400"></span>
              </span>
              Bartın &amp; Çevresinde 7/24 Aktif
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-6xl md:text-8xl font-black text-white mb-6 leading-none tracking-tight"
            >
              Bartın&apos;ın <br />
              <span className="text-yellow-400">Güvenilir</span><br />
              Taksisi
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed"
            >
              Bartın şehir içi, Amasra, İnkumu ve Ankara uzun yol transferi. Deneyimli şoför Cihan, konforlu araç, uygun fiyat.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <a
                href="tel:+905321783401"
                className="flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-yellow-400/30 hover:-translate-y-1 transition-all"
                aria-label="Bartın Taksiyi ara: 0532 178 34 01"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                0532 178 34 01
              </a>
              <a
                href="https://wa.me/905321783401"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-5 rounded-2xl font-bold text-lg transition-all"
                aria-label="WhatsApp ile Bartın Taksi çağır"
              >
                <svg className="h-5 w-5 fill-current text-green-400" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.845L.017 23.537a.75.75 0 0 0 .92.92l5.733-1.505A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.712 9.712 0 0 1-4.953-1.354l-.355-.212-3.683.967.981-3.593-.231-.368A9.698 9.698 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                </svg>
                WhatsApp
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-8"
              aria-label="Bartın Taksi istatistikleri"
            >
              {[
                { value: "7/24", label: "Hizmet" },
                { value: "4.9★", label: "Google Puanı" },
                { value: "248+", label: "Yorum" },
              ].map((s, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-black text-yellow-400">{s.value}</span>
                  <span className="text-sm text-white/50">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Services Section ─────────────────────────────── */}
      <section
        id="services"
        className="py-24 bg-white dark:bg-gray-950"
        aria-labelledby="services-heading"
        itemScope
        itemType="https://schema.org/Service"
      >
        <div className="container mx-auto px-4">
          <header className="text-center max-w-3xl mx-auto mb-16">
            <h2
              id="services-heading"
              className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight"
            >
              Bartın Taksi Hizmetleri
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Bartın içi ulaşım, Amasra turu, İnkumu transferi ve Ankara uzun yol hizmetleri.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-8 h-8" aria-hidden="true" />,
                title: "7/24 Şehir İçi Taksi",
                desc: "Bartın merkez, İnkumu, Amasra ve tüm ilçelere günün her saati hızlı ulaşım. Bartın taksi durağı olarak 7/24 hizmetinizdeyiz.",
                keywords: "bartın şehir içi taksi"
              },
              {
                icon: <MapPin className="w-8 h-8" aria-hidden="true" />,
                title: "Ankara & İstanbul Transfer",
                desc: "Bartın'dan Ankara, İstanbul gibi büyük şehirlere konforlu ve güvenli uzun yol transfer hizmeti. Önceden rezervasyon alınır.",
                keywords: "bartın ankara transfer"
              },
              {
                icon: <ShieldCheck className="w-8 h-8" aria-hidden="true" />,
                title: "Güvenli & Konforlu Yolculuk",
                desc: "Tüm araçlarımız bakımlı, şoförümüz deneyimlidir. Ailenizle, eşyalarınızla güvenle seyahat edebilirsiniz.",
                keywords: "güvenli bartın taksi"
              }
            ].map((item, idx) => (
              <article
                key={idx}
                className="group p-8 rounded-[2rem] bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:bg-yellow-50 dark:hover:bg-yellow-900/10 transition-colors duration-300"
                aria-label={item.title}
              >
                <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-gray-900 dark:text-white group-hover:bg-yellow-500 group-hover:text-black transition-all duration-300 transform group-hover:-rotate-3">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Taxi Photos Section ──────────────────────────── */}
      <section
        className="py-16 bg-gray-50 dark:bg-gray-900/30"
        aria-labelledby="taxi-photos-heading"
      >
        <div className="container mx-auto px-4">
          <header className="text-center mb-12">
            <h2
              id="taxi-photos-heading"
              className="text-3xl font-black text-gray-900 dark:text-white mb-3"
            >
              Bartın Taksi Aracımız
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              74 T 0116 plakalı, bakımlı ve konforlu taksiniz her zaman hazır
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <figure className="rounded-2xl overflow-hidden shadow-lg border-4 border-white dark:border-gray-800 hover:scale-[1.02] transition-transform duration-300">
              <img
                src={taxiFront}
                alt="Bartın Taksi 74 T 0116 plakalı araç ön görünüm - Birlik Durak Taksi"
                className="w-full h-64 object-cover"
                loading="lazy"
                width="600"
                height="256"
              />
              <figcaption className="bg-white dark:bg-gray-800 p-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">74 T 0116 · Ön Görünüm</span>
              </figcaption>
            </figure>
            <figure className="rounded-2xl overflow-hidden shadow-lg border-4 border-white dark:border-gray-800 hover:scale-[1.02] transition-transform duration-300">
              <img
                src={taxiBack}
                alt="Bartın Taksi 74 T 0116 plakalı araç arka görünüm - Birlik Durak Taksi Bartın"
                className="w-full h-64 object-cover"
                loading="lazy"
                width="600"
                height="256"
              />
              <figcaption className="bg-white dark:bg-gray-800 p-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">74 T 0116 · Arka Görünüm</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <Testimonials />

      {/* ── Map Section ──────────────────────────────────── */}
      <section
        id="map"
        className="py-20 bg-white dark:bg-black/50 overflow-hidden"
        aria-labelledby="map-heading"
        itemScope
        itemType="https://schema.org/LocalBusiness"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/3">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold tracking-widest text-sm uppercase mb-2 block">
                Konum
              </span>
              <h2
                id="map-heading"
                className="text-4xl font-black mb-6 text-gray-900 dark:text-white"
                itemProp="name"
              >
                Bartın Taksi Nerede?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                Ana durağımız{" "}
                <strong className="text-gray-900 dark:text-white" itemProp="address">
                  Bartın Birlik Durak Taksi
                </strong>
                . Telefon veya WhatsApp ile arayın, anında yola çıkalım.
              </p>

              <ul className="space-y-4 mb-8" aria-label="Bartın Taksi hizmet detayları">
                {[
                  "Bartın Birlik Durak'ta sabit ana durak",
                  "7/24 çağrı ile kapınıza gelir",
                  "Şehir içi ve Ankara uzun yol hizmeti",
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                    <div className="w-6 h-6 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="tel:+905321783401"
                className="inline-flex items-center justify-center gap-2 w-full lg:w-auto bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-2xl font-bold transition-colors shadow-lg"
                aria-label="Bartın Taksi hemen çağır - 0532 178 34 01"
                itemProp="telephone"
              >
                <Phone className="h-5 w-5" aria-hidden="true" /> Hemen Taksi Çağır
              </a>
            </div>

            <div className="lg:w-2/3 w-full">
              <MapComponent />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ──────────────────────────────────── */}
      <section
        className="py-20 bg-gray-50 dark:bg-gray-900"
        aria-labelledby="faq-heading"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <header className="text-center mb-12">
            <span className="text-yellow-600 dark:text-yellow-400 font-bold tracking-widest text-sm uppercase mb-2 block">
              Sık Sorulan Sorular
            </span>
            <h2
              id="faq-heading"
              className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight"
            >
              Bartın Taksi Hakkında
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Bartın taksi hizmeti hakkında merak ettiğiniz her şey burada.
            </p>
          </header>

          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────── */}
      <section
        id="contact"
        className="py-24 relative overflow-hidden"
        aria-labelledby="cta-heading"
      >
        <div className="absolute inset-0 bg-gray-900 dark:bg-black z-0" aria-hidden="true">
          <img
            src={taxiBack}
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
            alt=""
            loading="lazy"
            aria-hidden="true"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              id="cta-heading"
              className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight"
            >
              Yola Çıkmaya Hazır Mısınız?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Bartın&apos;dan Ankara&apos;ya, İnkumu&apos;ndan Amasra&apos;ya. Gece gündüz hizmetinizdeyiz. Bartın taksi için hemen arayın.
            </p>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10 inline-block w-full max-w-lg">
              <p className="text-white/60 uppercase text-sm font-bold tracking-widest mb-4">
                BARTIN TAKSİ - HEMEN ARAYIN
              </p>
              <a
                href="tel:+905321783401"
                className="block text-4xl md:text-5xl font-black text-yellow-400 hover:text-yellow-300 transition-colors mb-6"
                aria-label="Bartın Taksi ara: 0532 178 34 01"
              >
                0532 178 34 01
              </a>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://wa.me/905321783401"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-400 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                  aria-label="WhatsApp ile Bartın Taksi çağır"
                >
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" aria-hidden="true"></span> WhatsApp
                </a>
                <a
                  href="tel:+905321783401"
                  className="bg-white hover:bg-gray-100 text-black py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                  aria-label="Bartın Taksi telefon ile ara"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> Ara
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hidden SEO Text Block ────────────────────────── */}
      <div className="sr-only" aria-hidden="false">
        <p>
          Bartın Taksi – Bartın'ın güvenilir taksi durağı. Birlik Durak Taksi olarak Bartın merkez,
          Amasra, İnkumu, Ulus ve çevre ilçelere 7/24 taksi hizmeti sunuyoruz. Bartın Ankara transfer,
          Bartın İstanbul transfer ve şehir içi taksi hizmeti için 0532 178 34 01 numarasını arayın.
          Bartın taksi fiyatları uygun, şoförümüz Cihan deneyimli ve güvenilirdir. Bartın'da taksi
          arayanlar için en doğru adres Birlik Durak Taksi Bartın'dır.
        </p>
      </div>
    </main>
  );
}