export type Language = 'pt' | 'en';

export interface SetPiece {
  id: string;
  namePt: string;
  nameEn: string;
  image: string;
  color: string;
}

export interface ColorVariant {
  id: string;
  namePt: string;
  nameEn: string;
  hex: string;
  pricePt: string;
  oldPricePt?: string;
  priceEn: string;
  oldPriceEn?: string;
  coverImage: string;
  pieceCountPt: string;
  pieceCountEn: string;
}

export interface ProductItem {
  id: number | string;
  priceAmount?: number;
  hidePrice?: boolean;
  instagramUrl?: string | null;
  images?: string[];
  namePt: string;
  nameEn: string;
  categoryPt: string;
  categoryEn: string;
  pricePt: string;
  oldPricePt?: string;
  priceEn: string;
  oldPriceEn?: string;
  badge?: 'SALE' | 'SOLD_OUT' | 'BESTSELLER';
  image: string;
  descPt: string;
  descEn: string;
  isSet?: boolean;
  colorVariants?: ColorVariant[];
  pieces?: SetPiece[];
}

export interface SiteSlide {
  image: string;
  titlePt: string;
  titleEn: string;
  descriptionPt: string;
  descriptionEn: string;
}
export interface SiteFaq { id: number; qPt: string; qEn: string; aPt: string; aEn: string }
export interface SiteStat { target: number; suffix: string; labelPt: string; labelEn: string }
export interface SiteSettings {
  faqs: SiteFaq[];
  stats: SiteStat[];
  slides: SiteSlide[];
  aboutPt: string | null;
  aboutEn: string | null;
}
