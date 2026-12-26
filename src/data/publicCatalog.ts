import type { ProductItem, SiteSettings } from './types';

interface PublicProduct {
  id: string;
  name: string;
  description: string | null;
  category: string;
  price: number | null;
  hidePrice?: boolean;
  instagramUrl?: string | null;
  available: boolean;
  imageUrl: string | null;
  images?: string[];
}

export const apiUrl = (import.meta.env.VITE_API_URL || 'https://servih-sistema.onrender.com/api').replace(/\/+$/, '');
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const imageBase = apiUrl.replace(/\/api$/, '') + '/';
function resolveImage(path: string) {
  return new URL(path, new URL(imageBase, window.location.origin)).href;
}

export async function fetchPublicProducts(signal: AbortSignal): Promise<ProductItem[]> {
  const response = await fetch(apiUrl + '/products/public', { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Public catalog unavailable');
  const products: PublicProduct[] = await response.json();
  return products.map((product) => {
    const hidePrice = product.hidePrice === true || product.price == null;
    const price = hidePrice ? '' : currency.format(product.price!);
    const images = [...new Set([product.imageUrl, ...(product.images || [])]
      .filter((image): image is string => Boolean(image)).map(resolveImage))];
    return {
      id: product.id,
      namePt: product.name, nameEn: product.name,
      categoryPt: product.category, categoryEn: product.category,
      descPt: product.description ?? '', descEn: product.description ?? '',
      pricePt: price, priceEn: price,
      priceAmount: hidePrice ? undefined : product.price!,
      hidePrice, images, instagramUrl: product.instagramUrl,
      image: images[0] || '/logo/logo-original.png',
      badge: product.available ? undefined : 'SOLD_OUT',
    };
  });
}

export async function fetchSiteSettings(signal: AbortSignal): Promise<SiteSettings> {
  const response = await fetch(apiUrl + '/site/public', { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Site settings unavailable');
  const settings: SiteSettings = await response.json();
  return { ...settings, slides: settings.slides.map(slide => ({
    ...slide, image: resolveImage(slide.image)
  })) };
}
