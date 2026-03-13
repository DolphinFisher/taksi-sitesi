import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Murat Y.",
    date: "2 hafta önce",
    initials: "MY",
    color: "bg-blue-500",
    text: "Bartın içinde kullandığım en temiz taksi. Şoför bey çok saygılıydı, İnkumu'na gitmek için tercih ettim. Tam zamanında geldi.",
    stars: 5,
  },
  {
    id: 2,
    name: "Selin D.",
    date: "1 ay önce",
    initials: "SD",
    color: "bg-purple-500",
    text: "Ankara'ya acil gitmem gerekiyordu, uzun yol hizmetleri harika. Konforlu bir yolculuk oldu, fiyat konusunda da yardımcı oldular. Teşekkürler.",
    stars: 5,
  },
  {
    id: 3,
    name: "Caner Ö.",
    date: "3 gün önce",
    initials: "CÖ",
    color: "bg-green-600",
    text: "Gece geç saatte Bartın merkezden üniversiteye gitmek için aradım. Hemen geldiler. Güvenilir ve hızlı.",
    stars: 5,
  },
  {
    id: 4,
    name: "Elif K.",
    date: "2 ay önce",
    initials: "EK",
    color: "bg-orange-500",
    text: "Amasra gezimiz için tercih ettik. Turistlere karşı çok ilgililer, bölgeyi de iyi biliyorlar.",
    stars: 5,
  },
];

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export function Testimonials() {
  return (
    <section
      className="py-24 bg-gray-50 dark:bg-gray-900/50"
      aria-labelledby="testimonials-heading"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-10">
           <div className="bg-white p-2 rounded-full shadow-sm" aria-hidden="true">
             <GoogleIcon />
           </div>
           <h2 id="testimonials-heading" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
             Google Yorumları
           </h2>
        </div>

        <div
          className="flex items-center justify-center gap-2 mb-12"
          itemProp="aggregateRating"
          itemScope
          itemType="https://schema.org/AggregateRating"
        >
           <span className="text-4xl font-bold text-gray-900 dark:text-white" itemProp="ratingValue">4.9</span>
           <div className="flex flex-col">
              <div className="flex text-yellow-400" aria-label="5 üzerinden 4.9 yıldız">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                <span itemProp="reviewCount">248</span> Yorum
                <meta itemProp="bestRating" content="5" />
                <meta itemProp="worstRating" content="1" />
              </span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col h-full"
              itemScope
              itemType="https://schema.org/Review"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>
                  <div itemProp="author" itemScope itemType="https://schema.org/Person">
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white" itemProp="name">{review.name}</h4>
                    <span className="text-xs text-gray-500" itemProp="datePublished">{review.date}</span>
                  </div>
                </div>
                <div aria-hidden="true"><GoogleIcon /></div>
              </div>

              <div
                className="flex gap-0.5 mb-3 text-yellow-400"
                itemProp="reviewRating"
                itemScope
                itemType="https://schema.org/Rating"
              >
                <meta itemProp="ratingValue" content={String(review.stars)} />
                <meta itemProp="bestRating" content="5" />
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>

              <p
                className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-4"
                itemProp="reviewBody"
              >
                {review.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/maps/search/bartın+taksi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
            aria-label="Bartın Taksi Google yorumlarının tamamını gör"
          >
            Tüm yorumları gör
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}