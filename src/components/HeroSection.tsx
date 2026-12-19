import React, { useEffect, useState } from 'react';
import { Globe, ShoppingCart, ArrowRight } from 'lucide-react';
import type { Language, SiteSlide } from '../data/types';

interface Props {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  slides: SiteSlide[];
  hasFaq: boolean;
  onOpenCart: () => void;
  onOpenStory: () => void;
  onOpenCatalog: () => void;
}

const fallback: SiteSlide = {
  image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2000&q=85',
  titlePt: 'Servih para o seu lar',
  titleEn: 'Servih for your home',
  descriptionPt: 'Conheça nossos produtos para a cozinha e o dia a dia.',
  descriptionEn: 'Discover our products for the kitchen and everyday life.',
};

export function HeroSection({ lang, setLang, cartCount, slides, hasFaq, onOpenCart, onOpenStory, onOpenCatalog }: Props) {
  const items = slides.length ? slides : [fallback];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = index % items.length;

  useEffect(() => {
    if (items.length < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % items.length), 6000);
    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  return (
    <section className="p-2.5 sm:p-4 md:p-5">
      <div className="relative min-h-[560px] h-[82vh] max-h-[840px] overflow-hidden rounded-[24px] bg-[#2d2613] text-white"
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}>
        {items.map((slide, i) => (
          <img key={i} src={slide.image} alt="" aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${i === current ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/45" />
        <header className="relative z-10 flex items-center justify-between gap-3 px-5 pt-6 sm:px-10 lg:px-14">
          <nav className="hidden md:flex gap-7 text-sm font-medium">
            <a href="#about" className="hover:text-yellow-300">{lang === 'pt' ? 'Sobre' : 'About'}</a>
            <button onClick={onOpenCatalog} className="hover:text-yellow-300">{lang === 'pt' ? 'Produtos' : 'Products'}</button>
            {hasFaq && <a href="#faq" className="hover:text-yellow-300">{lang === 'pt' ? 'Dúvidas' : 'FAQ'}</a>}
            <a href="#contact" className="hover:text-yellow-300">{lang === 'pt' ? 'Contato' : 'Contact'}</a>
          </nav>
          <button onClick={onOpenCatalog} className="md:hidden rounded-full border border-white/40 px-3 py-2 text-xs">
            {lang === 'pt' ? 'Produtos' : 'Products'}
          </button>
          <button onClick={onOpenStory} className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
            <img src="/logo/symbol-yellow.png" alt="" className="h-8 w-auto" />
            <span className="text-xl font-bold">Servih</span>
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')} aria-label="Alternar idioma"
              className="flex items-center gap-1 rounded-full border border-white/30 px-2 py-1 text-xs"><Globe size={14} />{lang.toUpperCase()}</button>
            <button onClick={onOpenCart} aria-label="Carrinho" className="relative p-2"><ShoppingCart size={20} />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-yellow-300 px-1 text-xs text-black">{cartCount}</span>}
            </button>
          </div>
        </header>
        <div key={current} className="absolute bottom-12 left-5 right-5 sm:left-10 lg:left-14 max-w-2xl animate-[heroText_400ms_ease-out] motion-reduce:animate-none">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-tight">{lang === 'pt' ? items[current].titlePt : items[current].titleEn}</h1>
          <p className="mt-4 max-w-xl text-sm sm:text-lg text-white/85">{lang === 'pt' ? items[current].descriptionPt : items[current].descriptionEn}</p>
          <button onClick={onOpenCatalog} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#daab21] px-5 py-3 font-semibold text-[#2d2613]">
            {lang === 'pt' ? 'Ver catálogo' : 'View catalog'} <ArrowRight size={17} />
          </button>
        </div>
        {items.length > 1 && <div className="absolute bottom-4 right-5 flex gap-2">
          {items.map((_, i) => <button key={i} aria-label={`Slide ${i + 1}`} aria-current={i === current ? 'true' : undefined}
            onClick={() => setIndex(i)} className={`h-2 w-7 rounded-full ${i === current ? 'bg-yellow-300' : 'bg-white/45'}`} />)}
        </div>}
      </div>
      <style>{'@keyframes heroText { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }'}</style>
    </section>
  );
}
