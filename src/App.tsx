import { rememberReferral } from './components/WhatsAppLink';
import { useEffect, useState } from 'react';
import { ShoppingCart, Globe } from 'lucide-react';
import { Language, ProductItem, SiteSettings } from './data/types';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsGrid } from './components/ProductsGrid';
import { FaqSection } from './components/FaqSection';
import { CtaFooterSection } from './components/CtaFooterSection';
import { CatalogPage } from './components/CatalogPage';
import { CatalogHeader } from './components/CatalogHeader';
import { ProductPage } from './components/ProductPage';
import { productPath, routeFromPath } from './data/storefrontRoutes';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';
import { CartEntry, InteractiveDrawers } from './components/InteractiveDrawers';

import { fetchPublicProducts, fetchSiteSettings } from './data/publicCatalog';

export function App() {
  useEffect(rememberReferral, []);
  const [loadedProducts, setLoadedProducts] = useState<ProductItem[] | null>(null);
  const [catalogUnavailable, setCatalogUnavailable] = useState(false);
  const products = loadedProducts ?? [];
  const [site, setSite] = useState<SiteSettings>({ slides: [], faqs: [], stats: [], aboutPt: null, aboutEn: null });
  const [lang, setLang] = useState<Language>('pt');
  const [route, setRoute] = useState(() => routeFromPath(window.location.pathname));
  const currentPage = route.page;
  const isLegalPage = currentPage === 'privacy' || currentPage === 'terms';
  const product = route.page === 'product'
    ? products.find((item) => String(item.id) === route.id)
    : undefined;
  const productName = product && (lang === 'pt' ? product.namePt : product.nameEn);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(routeFromPath(window.location.pathname));
      setIsCartOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = productName
      ? `${productName} | Servih`
      : currentPage === 'terms'
      ? (lang === 'pt' ? 'Termos de Serviço | Servih' : 'Terms of Service | Servih')
      : currentPage === 'privacy'
      ? (lang === 'pt' ? 'Política de Privacidade | Servih' : 'Privacy Policy | Servih')
      : 'SERVIH — Elegância para o lar, propósito para a vida';
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [currentPage, lang, productName]);

  useEffect(() => {
    if (!product) return;
    const canonicalPath = productPath(product);
    if (canonicalPath !== window.location.pathname) {
      window.history.replaceState(window.history.state, '', canonicalPath + window.location.search + window.location.hash);
    }
  }, [product, route]);

  const navigate = (path: string, state: { servihLegalFrom?: boolean } = {}) => {
    if (window.location.pathname === path) return;
    window.history.pushState(state, '', path);
    setRoute(routeFromPath(path));
    setIsCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openHome = () => navigate('/');
  const openCatalog = () => navigate('/catalogo');
  const openPrivacy = () => navigate('/politica-de-privacidade/', { servihLegalFrom: true });
  const openTerms = () => navigate('/termos-de-servico/', { servihLegalFrom: true });

  const backFromLegal = () => {
    if (window.history.state?.servihLegalFrom) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', '/');
      setRoute({ page: 'home' });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isLegalPage || loadedProducts) return;
    setCatalogUnavailable(false);
    const controller = new AbortController();
    fetchPublicProducts(controller.signal)
      .then((items) => setLoadedProducts(items))
      .catch(() => {
        if (!controller.signal.aborted) setCatalogUnavailable(true);
      });
    return () => controller.abort();
  }, [isLegalPage, loadedProducts]);

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const handleUpdateQty = (productId: ProductItem['id'], delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (productId: ProductItem['id']) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  useEffect(() => {
    if (currentPage !== 'home') return;
    const controller = new AbortController();
    fetchSiteSettings(controller.signal).then(setSite).catch(() => {});
    return () => controller.abort();
  }, [currentPage]);

  const totalCartItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-[#2d2613] relative">
      {currentPage === 'terms' ? (
        <TermsPage lang={lang} setLang={setLang} onBack={backFromLegal} />
      ) : currentPage === 'privacy' ? (
        <PrivacyPage lang={lang} setLang={setLang} onBack={backFromLegal} />
      ) : currentPage === 'product' ? (
        <>
          <CatalogHeader
            lang={lang}
            setLang={setLang}
            cartCount={totalCartItems}
            backLabel={lang === 'pt' ? 'Catálogo' : 'Catalog'}
            onBack={openCatalog}
            onBackHome={openHome}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenStory={() => setIsStoryOpen(true)}
          />
          {product ? (
            <ProductPage
              key={product.id}
              product={product}
              products={products}
              lang={lang}
              onNavigate={navigate}
              onAddToCart={(item) => {
                handleAddToCart(item);
                setIsCartOpen(true);
              }}
            />
          ) : (
            <main className="mx-auto max-w-[1440px] px-6 py-24 text-center text-[#786b4c]" role="status">
              {catalogUnavailable
                ? (lang === 'pt' ? 'O catálogo está temporariamente indisponível.' : 'The catalog is temporarily unavailable.')
                : loadedProducts
                  ? (lang === 'pt' ? 'Produto não encontrado.' : 'Product not found.')
                  : (lang === 'pt' ? 'Carregando produto…' : 'Loading product…')}
            </main>
          )}
          <CtaFooterSection
            lang={lang}
            onOpenStory={() => setIsStoryOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
            onOpenPrivacy={openPrivacy}
            onOpenTerms={openTerms}
          />
        </>
      ) : currentPage === 'catalog' ? (
        <CatalogPage
          products={products}
          catalogUnavailable={catalogUnavailable}
          lang={lang}
          setLang={setLang}
          initialCategory={null}
          cartCount={totalCartItems}
          onBackHome={openHome}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenStory={() => setIsStoryOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenPrivacy={openPrivacy}
          onOpenTerms={openTerms}
          onAddToCart={handleAddToCart}
          onNavigate={navigate}
        />
      ) : (
        <>
          {/* Floating Sticky Glass Header on Scroll — Logo centered relative to page */}
          <div
            className={`fixed top-3 inset-x-0 z-40 px-4 sm:px-8 pointer-events-none transition-all duration-500 ${
              showStickyNav
                ? 'opacity-100 translate-y-0'
                : 'pointer-events-none opacity-0 -translate-y-6'
            }`}
          >
            <div className="relative max-w-6xl mx-auto bg-[#fdfbf7]/92 backdrop-blur-md border border-[#daab21]/30 rounded-full px-6 py-3 shadow-lg flex items-center justify-between pointer-events-auto">
              {/* Left Navigation */}
              <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#2d2613]/85">
                <a
                  href="#about"
                  className="hover:text-[#b58912] transition-colors"
                >
                  {lang === 'pt' ? 'Sobre' : 'About'}
                </a>

                <button onClick={openCatalog} className="hover:text-[#b58912] transition-colors">
                  {lang === 'pt' ? 'Produtos' : 'Products'}
                </button>

                <button
                  onClick={openCatalog}
                  className="hover:text-[#b58912] transition-colors cursor-pointer"
                >
                  {lang === 'pt' ? 'Catálogo' : 'Catalog'}
                </button>
                <a
                  href="#contact"
                  className="hover:text-[#b58912] transition-colors"
                >
                  {lang === 'pt' ? 'Contato' : 'Contact'}
                </a>
              </nav>

              {/* Mobile Left Link */}
              <button
                onClick={openCatalog}
                className="md:hidden text-xs font-semibold text-[#2d2613]"
              >
                {lang === 'pt' ? 'Catálogo' : 'Catalog'}
              </button>

              {/* Center Logo — Mathematically centered relative to the page */}
              <a
                href="#"
                className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"
              >
                <img
                  src="/logo/symbol-yellow.png"
                  alt="Servih"
                  className="h-6 w-auto"
                />
                <span className="font-bold text-base tracking-tight text-[#2d2613]">
                  Servih
                </span>
              </a>

              {/* Right Utility Buttons */}
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
                  className="flex items-center gap-1 text-[11px] font-semibold uppercase bg-[#f9f5e8] hover:bg-[#daab21]/30 text-[#2d2613] px-2.5 py-1 rounded-full border border-[#daab21]/25 cursor-pointer"
                >
                  <Globe className="w-3 h-3 text-[#b58912]" />
                  {lang.toUpperCase()}
                </button>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-1.5 rounded-full bg-[#daab21] text-[#2d2613] hover:bg-[#facc15] transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {totalCartItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2d2613] text-[#fef08a] text-[9px] font-bold flex items-center justify-center">
                      {totalCartItems}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Carrossel principal */}
          <HeroSection
            lang={lang}
            setLang={setLang}
            cartCount={totalCartItems}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenStory={() => setIsStoryOpen(true)}
            slides={site.slides}
            hasFaq={Boolean(site.faqs?.length)}
            onOpenCatalog={openCatalog}
          />

          {/* 2. About Us Section with Word-by-Word Scroll Reveal & Animated Counters */}
          <AboutSection lang={lang} stats={site.stats || []} statement={(lang === 'pt' ? site.aboutPt : site.aboutEn) || undefined} onOpenStory={() => setIsStoryOpen(true)} />

          <ProductsGrid products={products} lang={lang} onNavigate={navigate} onOpenCatalog={openCatalog} />

          {/* 5. FAQ Accordion Section with Blur-to-Clear Scroll Reveal */}
          <FaqSection lang={lang} faqs={site.faqs || []} />

          {/* 6. Pre-Footer CTA Banner & Dark Servih Footer */}
          <CtaFooterSection
            onOpenPrivacy={openPrivacy}
            onOpenTerms={openTerms}
            lang={lang}
            onOpenStory={() => setIsStoryOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
          />
        </>
      )}

      <InteractiveDrawers
        lang={lang}
        isCartOpen={isCartOpen}
        onCloseCart={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        isStoryOpen={isStoryOpen}
        onCloseStory={() => setIsStoryOpen(false)}
        isContactOpen={isContactOpen}
        onCloseContact={() => setIsContactOpen(false)}
      />
    </div>
  );
}

export default App;
