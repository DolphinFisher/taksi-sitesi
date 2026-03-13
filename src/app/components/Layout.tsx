import { Outlet, Link } from "react-router";
import { ThemeToggle } from "./ThemeToggle";
import { CarTaxiFront, Phone, Menu, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans">
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 py-3 shadow-sm" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-black text-2xl tracking-tighter group">
            <div className="bg-yellow-400 text-black p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
              <CarTaxiFront className="h-6 w-6" />
            </div>
            <span className="text-gray-900 dark:text-white">BARTIN<span className="text-yellow-500">TAKSİ</span></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-bold text-sm" aria-label="Ana navigasyon">
            <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">Ana Sayfa</Link>
            <a href="#services" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">Hizmetler</a>
            <a href="#map" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">Konum</a>
            <a href="#contact" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">İletişim</a>
            
            <div className="flex items-center gap-4 ml-4">
              <ThemeToggle />
              <a 
                href="tel:+905321783401" 
                className="flex items-center gap-2 bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black px-5 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg"
                aria-label="Bartın Taksi'yi ara: 0532 178 34 01"
              >
                <Phone className="h-4 w-4" />
                <span>0532 178 34 01</span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-900 dark:text-white"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-gray-950 pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6 text-xl font-bold">
              <Link 
                to="/" 
                className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Ana Sayfa <ArrowRight className="w-5 h-5 opacity-50" />
              </Link>
              <a 
                href="#services" 
                className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Hizmetler <ArrowRight className="w-5 h-5 opacity-50" />
              </a>
              <a 
                href="#map" 
                className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Konum <ArrowRight className="w-5 h-5 opacity-50" />
              </a>
              <a 
                href="#contact" 
                className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4"
                onClick={() => setIsMenuOpen(false)}
              >
                İletişim <ArrowRight className="w-5 h-5 opacity-50" />
              </a>
              
              <a 
                href="tel:+905321783401" 
                className="flex items-center justify-center gap-2 bg-yellow-500 text-black px-4 py-4 rounded-2xl font-black mt-4 shadow-xl"
              >
                <Phone className="h-5 w-5" />
                <span>HEMEN ARA</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-0">
        <Outlet />
      </main>

      <footer className="bg-gray-50 dark:bg-gray-900 pt-20 pb-10 border-t border-gray-200 dark:border-gray-800" aria-label="Site alt bilgisi" itemScope itemType="https://schema.org/TaxiService">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="flex items-center gap-2 font-black text-2xl tracking-tighter mb-6" aria-label="Bartın Taksi Ana Sayfa">
                <div className="bg-yellow-400 text-black p-2 rounded-lg" aria-hidden="true">
                  <CarTaxiFront className="h-5 w-5" />
                </div>
                <span className="text-gray-900 dark:text-white">BARTIN<span className="text-yellow-500">TAKSİ</span></span>
              </Link>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6" itemProp="description">
                Bartın'ın en güvenilir taksi durağı. Birlik Durak'tan şehir içi ve şehirler arası transfer hizmetleri. 7/24 hizmet.
              </p>
            </div>

            <nav aria-label="Hızlı bağlantılar">
              <h4 className="font-bold text-lg mb-6 text-gray-900 dark:text-white">Hızlı Linkler</h4>
              <ul className="space-y-4 text-gray-600 dark:text-gray-400">
                <li><Link to="/" className="hover:text-yellow-500 transition-colors">Ana Sayfa</Link></li>
                <li><a href="#services" className="hover:text-yellow-500 transition-colors">Hizmetlerimiz</a></li>
                <li><a href="#map" className="hover:text-yellow-500 transition-colors">Konum</a></li>
                <li><a href="#contact" className="hover:text-yellow-500 transition-colors">İletişim</a></li>
              </ul>
            </nav>

            <nav aria-label="Hizmet bölgeleri">
              <h4 className="font-bold text-lg mb-6 text-gray-900 dark:text-white">Hizmet Bölgeleri</h4>
              <ul className="space-y-4 text-gray-600 dark:text-gray-400">
                <li><a href="#services" className="hover:text-yellow-500 transition-colors" title="Bartın Merkez Taksi">Bartın Merkez</a></li>
                <li><a href="#services" className="hover:text-yellow-500 transition-colors" title="Amasra Taksi Hizmeti">Amasra</a></li>
                <li><a href="#services" className="hover:text-yellow-500 transition-colors" title="İnkumu Taksi Hizmeti">İnkumu</a></li>
                <li><a href="#services" className="hover:text-yellow-500 transition-colors" title="Bartın Ankara Transfer">Ankara Transfer</a></li>
                <li><a href="#services" className="hover:text-yellow-500 transition-colors" title="Bartın İstanbul Transfer">İstanbul Transfer</a></li>
              </ul>
            </nav>

            <div>
              <h4 className="font-bold text-lg mb-6 text-gray-900 dark:text-white">İletişim</h4>
              <address className="space-y-4 text-gray-600 dark:text-gray-400 not-italic" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <p className="flex items-start gap-3">
                  <span className="text-yellow-500" aria-hidden="true">📍</span>
                  <span>
                    <span itemProp="streetAddress">Birlik Durak Taksi</span>,{" "}
                    <span itemProp="addressLocality">Bartın</span>
                    <meta itemProp="addressCountry" content="TR" />
                    <meta itemProp="postalCode" content="74000" />
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-yellow-500" aria-hidden="true">📞</span>
                  <a href="tel:+905321783401" itemProp="telephone" className="hover:text-yellow-500 transition-colors" aria-label="Bartın Taksi telefon numarası">+90 532 178 34 01</a>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-yellow-500" aria-hidden="true">💬</span>
                  <a href="https://wa.me/905321783401" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors" aria-label="WhatsApp ile Bartın Taksi çağır">WhatsApp ile Yaz</a>
                </p>
              </address>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <p>© {new Date().getFullYear()} Bartın Taksi – Birlik Durak. Tüm hakları saklıdır.</p>
            <p className="mt-2 md:mt-0">
              <a href="https://maps.app.goo.gl/PapWLhNYxNX82Lyn7" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors" aria-label="Bartın Taksi Google Maps konumu">
                📍 Google Maps'te Bul
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}