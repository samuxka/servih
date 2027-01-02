import { productPath } from '../data/storefrontRoutes';
import type { Language, ProductItem } from '../data/types';
import { StorefrontLink } from './StorefrontLink';

export function ProductCardDescription({ product, lang }: { product: ProductItem; lang: Language }) {
  const description = (lang === 'pt' ? product.descPt : product.descEn).trim();
  if (!description) return null;

  return <p className="mt-1 line-clamp-2 break-words text-sm text-[#786b4c] lowercase first-letter:uppercase">{description}</p>;
}

export function ProductCard({ product, lang, onNavigate }: {
  product: ProductItem;
  lang: Language;
  onNavigate: (path: string) => void;
}) {
  const name = lang === 'pt' ? product.namePt : product.nameEn;

  return (
    <article>
      <StorefrontLink href={productPath(product)} onNavigate={onNavigate} className="group block">
        <div className="aspect-square overflow-hidden rounded-xl border border-[#daab21]/20 bg-[#f9f5e8]">
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
        <p className="mt-3 text-xs text-[#786b4c]">{lang === 'pt' ? product.categoryPt : product.categoryEn}</p>
        <h3 className="font-semibold group-hover:text-[#b58912]">{name}</h3>
      </StorefrontLink>
      <ProductCardDescription product={product} lang={lang} />
      {!product.hidePrice && <p className="mt-1 text-sm">{lang === 'pt' ? product.pricePt : product.priceEn}</p>}
    </article>
  );
}
