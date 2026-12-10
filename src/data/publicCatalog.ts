import type { ProductItem } from './siteData';

interface PublicProduct {
  id: string;
  name: string;
  description: string | null;
  category: string;
  price: number;
  available: boolean;
  imageUrl: string | null;
}

const apiUrl = (import.meta.env.VITE_API_URL || 'https://servih-sistema.onrender.com/api').replace(/\/+$/, '');
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export async function fetchPublicProducts(signal: AbortSignal): Promise<ProductItem[]> {
  const response = await fetch(apiUrl + '/products/public', { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Public catalog unavailable');

  const products: PublicProduct[] = await response.json();
  return products.map((product) => {
    const price = currency.format(product.price);
    const imageBase = apiUrl.replace(/\/api$/, '') + '/';
    return {
      id: product.id,
      namePt: product.name,
      nameEn: product.name,
      categoryPt: product.category,
      categoryEn: product.category,
      descPt: product.description ?? '',
      descEn: product.description ?? '',
      pricePt: price,
      priceEn: price,
      priceAmount: product.price,
      image: product.imageUrl ? new URL(product.imageUrl, new URL(imageBase, window.location.origin)).href : '/logo/logo-original.png',
      badge: product.available ? undefined : 'SOLD_OUT',
    };
  });
}
