import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1763872811028-5e34f3e42dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjB0YXhpJTIwbmlnaHQlMjBjaXR5JTIwcm9hZHxlbnwxfHx8fDE3NzI0OTAyODB8MA&ixlib=rb-4.1.0&q=80&w=1080";

export function SEOHead({
  title = "Bartın Taksi | 7/24 Taksi Hizmeti | Ankara Transfer | 0532 178 34 01",
  description = "Bartın Taksi – Bartın'ın en güvenilir taksi hizmeti. Birlik Durak'tan şehir içi, Amasra, İnkumu ve Ankara uzun yol transferi. 7/24 hizmet. Hemen ara: 0532 178 34 01",
  keywords = "bartın taksi, bartın taksi durağı, bartın taksi fiyatları, bartın taksi çağır, bartın ankara transfer, amasra taksi, inkumu taksi, bartın şehirlerarası taksi, 74 taksi, birlik durak taksi bartın, bartın vip transfer, bartın taksi numarası, cihan taksi bartın, bartın taksi hizmeti, bartın transfer, bartin taxi",
  canonicalUrl = "https://www.bartintaksi.com/",
  ogImage = "https://images.unsplash.com/photo-1763872811028-5e34f3e42dc2?w=1200&h=630&fit=crop",
}: SEOHeadProps) {
  useEffect(() => {
    // ─── HTML lang attribute ───────────────────────────────
    document.documentElement.lang = "tr";

    // ─── Title ────────────────────────────────────────────
    document.title = title;

    // ─── Helper: set/create meta by selector ──────────────
    const setMeta = (selector: string, attrKey: string, attrValue: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrKey, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // ─── Helper: set/create <link> ────────────────────────
    const setLink = (attrs: Record<string, string>) => {
      const selector = Object.entries(attrs)
        .filter(([k]) => k !== "href")
        .map(([k, v]) => `[${k}="${v}"]`)
        .join("");
      let el = document.querySelector(`link${selector}`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
        document.head.appendChild(el);
      } else {
        Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
      }
    };

    // ─── Helper: inject/update JSON-LD script ─────────────
    const injectSchema = (id: string, data: object) => {
      let el = document.querySelector(`#${id}`);
      if (!el) {
        el = document.createElement("script");
        el.id = id;
        el.setAttribute("type", "application/ld+json");
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data, null, 0);
    };

    // ══════════════════════════════════════════════════════
    // CORE META TAGS
    // ══════════════════════════════════════════════════════
    setMeta('meta[name="description"]',       "name", "description",       description);
    setMeta('meta[name="keywords"]',          "name", "keywords",          keywords);
    setMeta('meta[name="robots"]',            "name", "robots",            "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1");
    setMeta('meta[name="author"]',            "name", "author",            "Bartın Taksi – Cihan");
    setMeta('meta[name="revisit-after"]',     "name", "revisit-after",     "7 days");
    setMeta('meta[name="rating"]',            "name", "rating",            "general");
    setMeta('meta[name="language"]',          "name", "language",          "Turkish");
    setMeta('meta[name="viewport"]',          "name", "viewport",          "width=device-width, initial-scale=1");
    setMeta('meta[name="format-detection"]',  "name", "format-detection",  "telephone=yes, address=yes");
    setMeta('meta[name="theme-color"]',       "name", "theme-color",       "#FACC15"); // yellow-400
    setMeta('meta[name="msapplication-TileColor"]', "name", "msapplication-TileColor", "#FACC15");

    // ─── Apple / PWA ──────────────────────────────────────
    setMeta('meta[name="apple-mobile-web-app-capable"]',          "name", "apple-mobile-web-app-capable",          "yes");
    setMeta('meta[name="apple-mobile-web-app-status-bar-style"]', "name", "apple-mobile-web-app-status-bar-style", "black-translucent");
    setMeta('meta[name="apple-mobile-web-app-title"]',            "name", "apple-mobile-web-app-title",            "Bartın Taksi");

    // ════════════════════════════════════════════════��═════
    // GEOGRAPHIC META TAGS
    // ══════════════════════════════════════════════════════
    setMeta('meta[name="geo.region"]',    "name", "geo.region",    "TR-74");
    setMeta('meta[name="geo.placename"]', "name", "geo.placename", "Bartın, Türkiye");
    setMeta('meta[name="geo.position"]',  "name", "geo.position",  "41.6364;32.3375");
    setMeta('meta[name="ICBM"]',          "name", "ICBM",          "41.6364, 32.3375");

    // ══════════════════════════════════════════════════════
    // OPEN GRAPH
    // ══════════════════════════════════════════════════════
    setMeta('meta[property="og:type"]',         "property", "og:type",         "business.business");
    setMeta('meta[property="og:title"]',        "property", "og:title",        title);
    setMeta('meta[property="og:description"]',  "property", "og:description",  description);
    setMeta('meta[property="og:url"]',          "property", "og:url",          canonicalUrl);
    setMeta('meta[property="og:image"]',        "property", "og:image",        ogImage);
    setMeta('meta[property="og:image:width"]',  "property", "og:image:width",  "1200");
    setMeta('meta[property="og:image:height"]', "property", "og:image:height", "630");
    setMeta('meta[property="og:image:alt"]',    "property", "og:image:alt",    "Bartın Taksi – 7/24 Hizmet");
    setMeta('meta[property="og:image:type"]',   "property", "og:image:type",   "image/jpeg");
    setMeta('meta[property="og:locale"]',       "property", "og:locale",       "tr_TR");
    setMeta('meta[property="og:site_name"]',    "property", "og:site_name",    "Bartın Taksi");
    setMeta('meta[property="og:phone_number"]', "property", "og:phone_number", "+90 532 178 34 01");
    setMeta('meta[property="og:street-address"]', "property", "og:street-address", "Birlik Durak Taksi");
    setMeta('meta[property="og:locality"]',     "property", "og:locality",     "Bartın");
    setMeta('meta[property="og:country-name"]', "property", "og:country-name", "Türkiye");
    setMeta('meta[property="og:updated_time"]', "property", "og:updated_time", new Date().toISOString());

    // ══════════════════════════════════════════════════════
    // TWITTER CARD
    // ══════════��═══════════════════════════════════════════
    setMeta('meta[name="twitter:card"]',        "name", "twitter:card",        "summary_large_image");
    setMeta('meta[name="twitter:title"]',       "name", "twitter:title",       title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]',       "name", "twitter:image",       ogImage);
    setMeta('meta[name="twitter:image:alt"]',   "name", "twitter:image:alt",   "Bartın Taksi – 7/24 Hizmet");

    // ══════════════════════════════════════════════════════
    // LINKS
    // ══════════════════════════════════════════════════════
    setLink({ rel: "canonical",             href: canonicalUrl });
    setLink({ rel: "preconnect",            href: "https://fonts.googleapis.com" });
    setLink({ rel: "preconnect",            href: "https://images.unsplash.com" });
    setLink({ rel: "dns-prefetch",          href: "https://maps.googleapis.com" });
    setLink({ rel: "dns-prefetch",          href: "https://www.google-analytics.com" });
    // Preload LCP hero image → Core Web Vitals / ranking factor
    setLink({ rel: "preload", as: "image", href: HERO_IMAGE_URL, fetchpriority: "high" });

    // ══════════════════════════════════════════════════════
    // SCHEMA.ORG – WebSite
    // ══════════════════════════════════════════════════════
    injectSchema("schema-website", {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${canonicalUrl}#website`,
      "name": "Bartın Taksi",
      "alternateName": "Birlik Durak Taksi Bartın",
      "url": canonicalUrl,
      "description": description,
      "inLanguage": "tr-TR",
      "potentialAction": {
        "@type": "SearchAction",
        "target": { "@type": "EntryPoint", "urlTemplate": `${canonicalUrl}?q={search_term_string}` },
        "query-input": "required name=search_term_string"
      }
    });

    // ══════════════════════════════════════════════════════
    // SCHEMA.ORG – WebPage
    // ══════════════════════════════════════════════════════
    injectSchema("schema-webpage", {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": title,
      "description": description,
      "inLanguage": "tr-TR",
      "isPartOf": { "@id": `${canonicalUrl}#website` },
      "about": { "@id": `${canonicalUrl}#business` },
      "datePublished": "2026-01-01",
      "dateModified": "2026-03-02",
      "breadcrumb": { "@id": `${canonicalUrl}#breadcrumb` }
    });

    // ══════════════════════════════════════════════════════
    // SCHEMA.ORG – Organization
    // ══════════════════════════════════════════════════════
    injectSchema("schema-organization", {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${canonicalUrl}#organization`,
      "name": "Bartın Taksi",
      "url": canonicalUrl,
      "logo": {
        "@type": "ImageObject",
        "url": ogImage,
        "width": 1200,
        "height": 630
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+905321783401",
        "contactType": "customer service",
        "areaServed": "TR",
        "availableLanguage": "Turkish",
        "contactOption": "TollFree",
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "opens": "00:00",
          "closes": "23:59",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
        }
      },
      "sameAs": [
        "https://maps.app.goo.gl/PapWLhNYxNX82Lyn7",
        "https://wa.me/905321783401",
        "https://www.google.com/maps/search/bartın+taksi"
      ]
    });

    // ══════════════════════════════════════════════════════
    // SCHEMA.ORG – TaxiService + LocalBusiness (full)
    // ══════════════════════════════════════════════════════
    injectSchema("schema-localbusiness", {
      "@context": "https://schema.org",
      "@type": ["TaxiService", "LocalBusiness"],
      "@id": `${canonicalUrl}#business`,
      "name": "Bartın Taksi – Birlik Durak",
      "alternateName": ["Bartın Taksi", "Cihan Taksi", "Birlik Durak Taksi Bartın"],
      "description": "Bartın'ın en güvenilir taksi hizmeti. Şehir içi, Amasra, İnkumu ve Ankara uzun yol transferi. 7/24 hizmet.",
      "url": canonicalUrl,
      "telephone": "+905321783401",
      "image": ogImage,
      "priceRange": "₺₺",
      "currenciesAccepted": "TRY",
      "paymentAccepted": "Nakit, Kredi Kartı",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Birlik Durak",
        "addressLocality": "Bartın",
        "addressRegion": "Bartın",
        "postalCode": "74000",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.6364,
        "longitude": 32.3375
      },
      "hasMap": "https://maps.app.goo.gl/PapWLhNYxNX82Lyn7",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      },
      "areaServed": [
        { "@type": "City",  "name": "Bartın",  "sameAs": "https://www.wikidata.org/wiki/Q131596" },
        { "@type": "City",  "name": "Amasra",  "sameAs": "https://www.wikidata.org/wiki/Q738018" },
        { "@type": "Place", "name": "İnkumu" },
        { "@type": "City",  "name": "Ulus" },
        { "@type": "City",  "name": "Ankara",  "sameAs": "https://www.wikidata.org/wiki/Q3640" },
        { "@type": "City",  "name": "İstanbul","sameAs": "https://www.wikidata.org/wiki/Q406" }
      ],
      "serviceArea": {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 41.6364, "longitude": 32.3375 },
        "geoRadius": "300000"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Bartın Taksi Hizmetleri",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bartın Şehir İçi Taksi",
              "description": "Bartın merkez ve çevre ilçelere 7/24 şehir içi taksi hizmeti"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bartın Ankara Transfer",
              "description": "Bartın'dan Ankara'ya konforlu uzun yol transfer hizmeti"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Amasra Taksi",
              "description": "Bartın merkezden Amasra'ya özel taksi hizmeti"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "İnkumu Taksi",
              "description": "Bartın'dan İnkumu'na taksi hizmeti"
            }
          }
        ]
      },
      "employee": {
        "@type": "Person",
        "name": "Cihan",
        "jobTitle": "Taksi Şoförü ve İşletmeci",
        "telephone": "+905321783401"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "248",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "author": { "@type": "Person", "name": "Murat Y." },
          "reviewBody": "Bartın içinde kullandığım en temiz taksi. Şoför bey çok saygılıydı, İnkumu'na gitmek için tercih ettim. Tam zamanında geldi.",
          "datePublished": "2026-02-16"
        },
        {
          "@type": "Review",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "author": { "@type": "Person", "name": "Selin D." },
          "reviewBody": "Ankara'ya acil gitmem gerekiyordu, uzun yol hizmetleri harika. Konforlu bir yolculuk oldu.",
          "datePublished": "2026-02-02"
        },
        {
          "@type": "Review",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "author": { "@type": "Person", "name": "Elif K." },
          "reviewBody": "Amasra gezimiz için tercih ettik. Turistlere karşı çok ilgililer, bölgeyi de iyi biliyorlar.",
          "datePublished": "2025-12-30"
        },
        {
          "@type": "Review",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
          "author": { "@type": "Person", "name": "Caner Ö." },
          "reviewBody": "Gece geç saatte Bartın merkezden üniversiteye gitmek için aradım. Hemen geldiler. Güvenilir ve hızlı.",
          "datePublished": "2026-02-27"
        }
      ],
      "sameAs": [
        "https://maps.app.goo.gl/PapWLhNYxNX82Lyn7",
        "https://wa.me/905321783401"
      ]
    });

    // ══════════════════════════════════════════════════════
    // SCHEMA.ORG – FAQPage
    // ══════════════════════════════════════════════════════
    injectSchema("schema-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Bartın taksi telefon numarası nedir?",
          "acceptedAnswer": { "@type": "Answer", "text": "Bartın Taksi'nin telefon numarası 0532 178 34 01'dir. Cihan ile 7/24 iletişime geçebilirsiniz." }
        },
        {
          "@type": "Question",
          "name": "Bartın'dan Ankara'ya transfer ne kadar sürer?",
          "acceptedAnswer": { "@type": "Answer", "text": "Bartın'dan Ankara'ya transfer yaklaşık 3-3.5 saat sürmektedir. Önceden rezervasyon yaptırmanızı tavsiye ederiz." }
        },
        {
          "@type": "Question",
          "name": "Bartın taksi 7/24 hizmet veriyor mu?",
          "acceptedAnswer": { "@type": "Answer", "text": "Evet, Bartın Taksi gece gündüz 7/24 hizmet vermektedir. İstediğiniz saatte 0532 178 34 01 numarasını arayabilirsiniz." }
        },
        {
          "@type": "Question",
          "name": "Amasra'ya Bartın taksiyle gidebilir miyim?",
          "acceptedAnswer": { "@type": "Answer", "text": "Evet, Bartın merkezden Amasra ve İnkumu'ya taksi hizmeti verilmektedir. 0532 178 34 01 numarasını arayarak rezervasyon yaptırabilirsiniz." }
        },
        {
          "@type": "Question",
          "name": "Bartın Birlik Durak Taksi nerede?",
          "acceptedAnswer": { "@type": "Answer", "text": "Ana durağımız Bartın Birlik Durak Taksi'dir. Telefon veya WhatsApp ile bizi arayarak bulunduğunuz konuma gelebiliriz." }
        },
        {
          "@type": "Question",
          "name": "Bartın taksi WhatsApp ile çağrılabilir mi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Evet, WhatsApp üzerinden +90 532 178 34 01 numarasına mesaj atarak da taksi çağırabilirsiniz." }
        },
        {
          "@type": "Question",
          "name": "Bartın taksi fiyatları ne kadar?",
          "acceptedAnswer": { "@type": "Answer", "text": "Bartın taksi fiyatları mesafeye göre değişmektedir. Şehir içi için taksimetre geçerlidir. Ankara transferi için önceden fiyat almak için 0532 178 34 01'i arayabilirsiniz." }
        },
        {
          "@type": "Question",
          "name": "Bartın'dan İstanbul'a taksi gidiyor mu?",
          "acceptedAnswer": { "@type": "Answer", "text": "Evet, Bartın'dan İstanbul'a uzun yol transfer hizmeti verilmektedir. Rezervasyon için 0532 178 34 01 numarasını arayın." }
        }
      ]
    });

    // ══════════════════════════════════════════════════════
    // SCHEMA.ORG – BreadcrumbList
    // ══════════════════════════════════════════════════════
    injectSchema("schema-breadcrumb", {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": canonicalUrl }
      ]
    });

    return () => {
      document.title = "Bartın Taksi";
    };
  }, [title, description, keywords, canonicalUrl, ogImage]);

  return null;
}
