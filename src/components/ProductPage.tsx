import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language, ProductItem } from '../data/types';
import { ProductCard } from './ProductCard';

const chevronButton = 'grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#daab21]/30 bg-[#fdfbf7] text-[#2d2613] hover:bg-[#f9f5e8] disabled:cursor-default disabled:opacity-40';

function ProductGallery({ product, lang }: { product: ProductItem; lang: Language }) {
  const [index, setIndex] = useState(0);
  const images = product.images?.length ? product.images : [product.image];
  const name = lang === 'pt' ? product.namePt : product.nameEn;
  const hasGallery = images.length > 1;

  function move(direction: number) {
    setIndex((previous) => (previous + direction + images.length) % images.length);
  }

  return (
    <div
      role="group"
      aria-label={lang === 'pt' ? 'Fotos do produto' : 'Product photos'}
      className="relative aspect-square min-w-0 overflow-hidden rounded-xl border border-[#daab21]/20 bg-[#f9f5e8] lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(65vw,calc(100svh-7rem),52rem)]"
    >
      <img src={images[index] || images[0]} alt={name} className="h-full w-full object-contain" />
      {hasGallery && (
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-5 sm:bottom-5">
          <div className="flex min-w-0 flex-wrap items-center rounded-2xl bg-[#2d2613]/85 px-1.5 py-0.5">
            {images.map((image, photoIndex) => {
              const active = photoIndex === index;
              return (
                <button
                  key={image}
                  type="button"
                  aria-label={lang === 'pt' ? `Foto ${photoIndex + 1} de ${images.length}` : `Photo ${photoIndex + 1} of ${images.length}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => setIndex(photoIndex)}
                  className={`grid h-8 cursor-pointer place-items-center rounded-full transition-[width] duration-300 ease-in-out focus-visible:outline-white motion-reduce:transition-none ${active ? 'w-10' : 'w-6'}`}
                >
                  <span className={`h-2 rounded-full transition-[width,background-color] duration-300 ease-in-out motion-reduce:transition-none ${active ? 'w-6 bg-[#facc15]' : 'w-2 bg-white/80'}`} />
                </button>
              );
            })}
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" className={chevronButton} onClick={() => move(-1)} aria-label={lang === 'pt' ? 'Foto anterior' : 'Previous photo'}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={chevronButton} onClick={() => move(1)} aria-label={lang === 'pt' ? 'Próxima foto' : 'Next photo'}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function RecommendedProducts({ products, lang, onNavigate }: {
  products: ProductItem[];
  lang: Language;
  onNavigate: (path: string) => void;
}) {
  const carousel = useRef<HTMLUListElement>(null);
  const [controls, setControls] = useState({ previous: false, next: false });

  useEffect(() => {
    const list = carousel.current;
    if (!list) return;

    const updateControls = () => {
      setControls({
        previous: list.scrollLeft > 1,
        next: list.scrollLeft + list.clientWidth < list.scrollWidth - 1,
      });
    };
    const observer = new ResizeObserver(updateControls);
    observer.observe(list);
    list.addEventListener('scroll', updateControls, { passive: true });
    updateControls();

    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', updateControls);
    };
  }, [products.length]);

  function move(direction: number) {
    const list = carousel.current;
    const first = list?.children[0];
    const second = list?.children[1];
    if (!list || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section aria-labelledby="recommended-products-title" className="border-t border-[#daab21]/25 pt-8 sm:pt-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 id="recommended-products-title" className="text-2xl font-medium tracking-tight sm:text-3xl">
          {lang === 'pt' ? 'Produtos recomendados' : 'Recommended products'}
        </h2>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={chevronButton} onClick={() => move(-1)} disabled={!controls.previous} aria-controls="recommended-products" aria-label={lang === 'pt' ? 'Produtos anteriores' : 'Previous products'}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className={chevronButton} onClick={() => move(1)} disabled={!controls.next} aria-controls="recommended-products" aria-label={lang === 'pt' ? 'Próximos produtos' : 'Next products'}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        ref={carousel}
        id="recommended-products"
        className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%-1rem)/2)] grid-flow-col gap-4 overflow-x-auto py-1 md:auto-cols-[calc((100%-2rem)/3)] lg:auto-cols-[calc((100%-4.5rem)/4)] lg:gap-6"
      >
        {products.map((product) => (
          <li key={product.id} className="min-w-0 snap-start">
            <ProductCard product={product} lang={lang} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProductPage({ product, products, lang, onNavigate, onAddToCart }: {
  product: ProductItem;
  products: ProductItem[];
  lang: Language;
  onNavigate: (path: string) => void;
  onAddToCart: (product: ProductItem) => void;
}) {
  const isPortuguese = lang === 'pt';
  const description = (isPortuguese ? product.descPt : product.descEn).trim();
  const oldPrice = isPortuguese ? product.oldPricePt : product.oldPriceEn;
  const category = product.categoryPt;
  const otherProducts = products.filter((item) => item.id !== product.id);
  const recommended = [
    ...otherProducts.filter((item) => item.categoryPt === category),
    ...otherProducts.filter((item) => item.categoryPt !== category),
  ];

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-10 sm:pt-8 lg:px-16">
      <div className="mb-10 grid items-start gap-6 sm:mb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:gap-8">
        <ProductGallery product={product} lang={lang} />
        <section className="min-w-0 lg:py-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#805e00]">{isPortuguese ? category : product.categoryEn}</p>
          <h1 className="mt-2 break-words text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{isPortuguese ? product.namePt : product.nameEn}</h1>
          {!product.hidePrice && (
            <p className="mt-4 flex flex-wrap items-baseline gap-2 text-2xl font-semibold">
              {isPortuguese ? product.pricePt : product.priceEn}
              {oldPrice && <s className="text-sm font-normal text-[#786b4c]">{oldPrice}</s>}
            </p>
          )}
          {product.badge === 'SOLD_OUT' ? (
            <p className="mt-6 rounded-xl bg-[#f9f5e8] px-4 py-3 text-sm font-semibold">{isPortuguese ? 'Produto esgotado' : 'Sold out'}</p>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="mt-6 w-full cursor-pointer rounded-xl bg-[#daab21] px-4 py-3 font-semibold transition-colors hover:bg-[#facc15]"
            >
              {isPortuguese ? 'Adicionar à sacola' : 'Add to bag'}
            </button>
          )}
          {description && (
            <div className="mt-8 border-t border-[#daab21]/25 pt-5">
              <h2 className="text-base font-semibold">{isPortuguese ? 'Descrição' : 'Description'}</h2>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#786b4c]">{description}</p>
            </div>
          )}
          {product.instagramUrl && (
            <a href={product.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#805e00] underline">
              {isPortuguese ? 'Ver publicação no Instagram' : 'View Instagram post'}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </section>
      </div>
      {recommended.length > 0 && <RecommendedProducts products={recommended} lang={lang} onNavigate={onNavigate} />}
    </main>
  );
}
