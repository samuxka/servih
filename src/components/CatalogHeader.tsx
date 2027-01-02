import { ArrowLeft, Globe, ShoppingCart, User } from 'lucide-react';
import type { Language } from '../data/types';

export function CatalogHeader({ lang, setLang, cartCount, backLabel, onBack, onBackHome, onOpenCart, onOpenStory }: {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  backLabel: string;
  onBack: () => void;
  onBackHome: () => void;
  onOpenCart: () => void;
  onOpenStory: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#fdfbf7]/90 backdrop-blur-md border-b border-[#daab21]/25 px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between">
      <button
        onClick={onBack}
        className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2d2613] hover:text-[#b58912] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>{backLabel}</span>
      </button>

      <button
        onClick={onBackHome}
        className="absolute left-1/2 -translate-x-1/2 group flex items-center gap-2.5 cursor-pointer"
      >
        <img
          src="/logo/symbol-yellow.png"
          alt=""
          className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform"
        />
        <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#2d2613] group-hover:text-[#b58912] transition-colors">
          Servih
        </span>
      </button>

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-[#f9f5e8] hover:bg-[#daab21] text-[#2d2613] px-3 py-1.5 rounded-full border border-[#daab21]/30 transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#b58912]" />
          <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
        </button>

        <button
          onClick={onOpenCart}
          aria-label={lang === 'pt' ? 'Carrinho' : 'Cart'}
          className="relative p-2 rounded-full bg-[#f9f5e8] hover:bg-[#daab21]/25 text-[#2d2613] transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-[18px] h-[18px]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#daab21] text-[#2d2613] text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenStory}
          aria-label={lang === 'pt' ? 'Nossa História' : 'Our Story'}
          className="hidden sm:flex p-2 rounded-full bg-[#f9f5e8] hover:bg-[#daab21]/25 text-[#2d2613] transition-colors cursor-pointer"
        >
          <User className="w-[18px] h-[18px]" />
        </button>
      </div>
    </header>
  );
}
