import { ArrowUpRight } from 'lucide-react';
import type { Language, ProductItem } from '../data/types';
import { ProductCard } from './ProductCard';

export function ProductsGrid({ products, lang, onNavigate, onOpenCatalog }: {
  products: ProductItem[]; lang: Language; onNavigate: (path: string) => void; onOpenCatalog: () => void;
}) {
  return (
    <section id="products" className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="text-3xl font-medium tracking-tight">{lang === 'pt' ? 'Nossos produtos' : 'Our products'}</h2>
        <button onClick={onOpenCatalog} className="inline-flex items-center gap-2 rounded-full bg-[#daab21] px-4 py-2 text-sm font-semibold">
          {lang === 'pt' ? 'Ver catálogo' : 'View catalog'} <ArrowUpRight size={16} />
        </button>
      </div>
      {products.length === 0 && <p className="text-sm text-[#786b4c]">{lang === 'pt' ? 'Nenhum produto disponível no momento.' : 'No products available right now.'}</p>}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {products.slice(0, 8).map(product => <ProductCard key={product.id} product={product} lang={lang} onNavigate={onNavigate} />)}
      </div>
    </section>
  );
}
