import type { ProductItem } from './types';

export type StorefrontRoute =
  | { page: 'home' | 'catalog' | 'privacy' | 'terms' }
  | { page: 'product'; id: string | null };

export function routeFromPath(path: string): StorefrontRoute {
  const pathname = path.replace(/\/+$/, '');
  if (pathname === '/politica-de-privacidade') return { page: 'privacy' };
  if (pathname === '/termos-de-servico') return { page: 'terms' };
  if (pathname === '/catalogo') return { page: 'catalog' };

  const product = /^\/catalogo\/[^/]+\/([^/]+)$/.exec(pathname);
  if (product) {
    try {
      return { page: 'product', id: decodeURIComponent(product[1]) };
    } catch {
      return { page: 'product', id: null };
    }
  }

  return { page: 'home' };
}

export function productPath(product: ProductItem) {
  const category = product.categoryPt
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

  return `/catalogo/${encodeURIComponent(category || 'produtos')}/${encodeURIComponent(product.id)}`;
}
