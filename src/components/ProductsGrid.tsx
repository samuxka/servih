import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language, ProductItem } from '../data/types';

function ProductCard({ product, lang, onSelect }: {
  product: ProductItem; lang: Language; onSelect: (p: ProductItem) => void;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const images = product.images?.length ? product.images : [product.image];
  const name = lang === 'pt' ? product.namePt : product.nameEn;
  return <article>
    <button onClick={() => onSelect({ ...product, image: images[selectedImage], images: [...images.slice(selectedImage), ...images.slice(0, selectedImage)] })} className="group block w-full text-left" aria-label={name}>
      <div className="aspect-square overflow-hidden rounded-xl border border-[#daab21]/20 bg-[#f9f5e8]">
        <img src={images[selectedImage] || product.image} alt={name} loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
      </div>
    </button>
    {images.length > 1 && <div className="mt-2 flex flex-wrap gap-1.5">
      {images.map((image, i) => <button key={image} type="button" onClick={() => setSelectedImage(i)}
        aria-label={`Foto ${i + 1} de ${name}`} aria-pressed={i === selectedImage}
        className={`h-10 w-10 overflow-hidden rounded-md border-2 bg-[#f9f5e8] ${i === selectedImage ? 'border-[#b58912]' : 'border-transparent'}`}>
        <img src={image} alt="" loading="lazy" className="h-full w-full object-contain" />
      </button>)}
    </div>}
    <p className="mt-3 text-xs text-[#786b4c]">{lang === 'pt' ? product.categoryPt : product.categoryEn}</p>
    <button onClick={() => onSelect(product)} className="text-left font-semibold hover:text-[#b58912]">{name}</button>
    {!product.hidePrice && <p className="mt-1 text-sm">{lang === 'pt' ? product.pricePt : product.priceEn}</p>}
  </article>;
}

export function ProductsGrid({ products, lang, onSelect, onOpenCatalog }: {
  products: ProductItem[]; lang: Language; onSelect: (p: ProductItem) => void; onOpenCatalog: () => void;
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
        {products.slice(0, 8).map(product => <ProductCard key={product.id} product={product} lang={lang} onSelect={onSelect} />)}
      </div>
    </section>
  );
}
