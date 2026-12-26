import { WhatsAppLink } from './WhatsAppLink';
import React, { useEffect, useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Heart,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { Language, ProductItem } from '../data/types';

export interface CartEntry {
  product: ProductItem;
  qty: number;
}

interface InteractiveDrawersProps {
  lang: Language;
  isCartOpen: boolean;
  onCloseCart: () => void;
  cart: CartEntry[];
  onUpdateQty: (productId: ProductItem['id'], delta: number) => void;
  onRemoveItem: (productId: ProductItem['id']) => void;
  selectedProduct: ProductItem | null;
  onCloseProduct: () => void;
  onAddToCart: (product: ProductItem) => void;
  isStoryOpen: boolean;
  onCloseStory: () => void;
  isContactOpen: boolean;
  onCloseContact: () => void;
}

export const InteractiveDrawers: React.FC<InteractiveDrawersProps> = ({
  lang,
  isCartOpen,
  onCloseCart,
  cart,
  onUpdateQty,
  onRemoveItem,
  selectedProduct,
  onCloseProduct,
  onAddToCart,
  isStoryOpen,
  onCloseStory,
  isContactOpen,
  onCloseContact,
}) => {
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => { setImageIndex(0); }, [selectedProduct]);
  const gallery = selectedProduct?.images?.length ? selectedProduct.images : selectedProduct ? [selectedProduct.image] : [];

  return (
    <>
      {/* 1. Shopping Cart Drawer */}
      {isCartOpen && (
        <div
          onClick={onCloseCart}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#fdfbf7] h-full shadow-2xl p-6 flex flex-col justify-between border-l border-[#daab21]/30 animate-text-blur-in"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#daab21]/25">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#daab21]" />
                  <h3 className="text-lg font-semibold text-[#2d2613]">
                    {lang === 'pt' ? 'Sua Sacola Servih' : 'Your Servih Bag'}
                  </h3>
                </div>
                <button
                  onClick={onCloseCart}
                  className="p-1.5 rounded-full hover:bg-[#f9f5e8] text-[#2d2613] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-20 text-center">
                  <img
                    src="/logo/symbol-yellow.png"
                    alt="Servih"
                    className="w-12 h-12 mx-auto mb-4 opacity-50"
                  />
                  <p className="text-sm text-[#786b4c]">
                    {lang === 'pt'
                      ? 'Sua sacola está vazia. Explore nossa coleção!'
                      : 'Your shopping bag is currently empty.'}
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-4 max-h-[65vh] overflow-y-auto pr-1">
                  {cart.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3.5 bg-[#f9f5e8] p-3 rounded-xl border border-[#daab21]/20"
                    >
                      <img
                        src={product.image}
                        alt={lang === 'pt' ? product.namePt : product.nameEn}
                        className="w-16 h-16 object-contain rounded-lg bg-white p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-medium text-[#2d2613] truncate">
                          {lang === 'pt' ? product.namePt : product.nameEn}
                        </h4>
                        <p className="text-xs font-bold text-[#b58912] mt-0.5">
                          {!product.hidePrice && (lang === 'pt' ? product.pricePt : product.priceEn)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="w-6 h-6 rounded bg-white border border-[#daab21]/30 text-xs font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold">{qty}</span>
                          <button
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="w-6 h-6 rounded bg-white border border-[#daab21]/30 text-xs font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="p-1.5 text-[#786b4c] hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-[#daab21]/25">
                <WhatsAppLink
                  href={`https://wa.me/5575988162781?text=${encodeURIComponent(
                    `Olá! Gostaria de finalizar meu pedido na SERVIH:\n` +
                      cart
                        .map(
                          (c) =>
                            `- ${c.qty}x ${c.product.namePt} ${c.product.hidePrice ? '' : `(${c.product.pricePt})`}`
                        )
                        .join('\n')
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-xl bg-[#daab21] hover:bg-[#c59815] text-[#2d2613] font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <span>
                    {lang === 'pt'
                      ? 'Finalizar Pedido pelo WhatsApp'
                      : 'Complete Order via WhatsApp'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </WhatsAppLink>
              </div>
            )}
          </div>
        </div>
      )}

      {selectedProduct && (
        <div onClick={onCloseProduct} className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div role="dialog" aria-modal="true" aria-label={lang === 'pt' ? selectedProduct.namePt : selectedProduct.nameEn}
            onClick={e => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#fdfbf7] p-5 sm:p-8">
            <button onClick={onCloseProduct} aria-label="Fechar" className="absolute right-4 top-4 rounded-full bg-[#f9f5e8] p-2"><X size={18} /></button>
            <div className="grid items-start gap-6 pt-8 sm:grid-cols-2">
              <div>
                <div className="aspect-square rounded-xl bg-[#f9f5e8]">
                  <img src={gallery[imageIndex] || selectedProduct.image} alt={lang === 'pt' ? selectedProduct.namePt : selectedProduct.nameEn}
                    className="h-full w-full object-contain" />
                </div>
                {gallery.length > 1 && <div className="mt-3 grid grid-cols-5 gap-2">
                  {gallery.map((image, i) => <button key={image} onClick={() => setImageIndex(i)}
                    aria-label={`Foto ${i + 1}`} aria-pressed={i === imageIndex}
                    className={`aspect-square overflow-hidden rounded-lg border-2 bg-[#f9f5e8] ${i === imageIndex ? 'border-[#b58912]' : 'border-transparent'}`}>
                    <img src={image} alt="" className="h-full w-full object-contain" />
                  </button>)}
                </div>}
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#b58912]">{lang === 'pt' ? selectedProduct.categoryPt : selectedProduct.categoryEn}</p>
                <h3 className="mt-2 text-2xl font-semibold">{lang === 'pt' ? selectedProduct.namePt : selectedProduct.nameEn}</h3>
                {!selectedProduct.hidePrice && <p className="mt-3 text-lg font-bold">{lang === 'pt' ? selectedProduct.pricePt : selectedProduct.priceEn}</p>}
                <p className="my-5 text-sm text-[#786b4c]">{lang === 'pt' ? selectedProduct.descPt : selectedProduct.descEn}</p>
                {selectedProduct.badge === 'SOLD_OUT' ? <p>{lang === 'pt' ? 'Produto esgotado' : 'Sold out'}</p> :
                  <button onClick={() => { onAddToCart(selectedProduct); onCloseProduct(); }}
                    className="w-full rounded-xl bg-[#daab21] px-4 py-3 font-semibold">{lang === 'pt' ? 'Adicionar à sacola' : 'Add to bag'}</button>}
                {selectedProduct.instagramUrl && (
                  <a href={selectedProduct.instagramUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#805e00] underline">
                    {lang === 'pt' ? 'Ver publicação no Instagram' : 'View Instagram post'}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. SERVIH Brand Story Modal ("Nossa História") */}
      {isStoryOpen && (
        <div
          onClick={onCloseStory}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fdfbf7] rounded-2xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl border border-[#daab21]/35 relative my-8 animate-text-blur-in max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onCloseStory}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#f9f5e8] hover:bg-[#daab21]/25 text-[#2d2613] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <img
                src="/logo/logo-original.png"
                alt="SERVIH Logo Oficial"
                className="h-24 sm:h-28 mx-auto object-contain mb-2"
              />
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#b58912] font-semibold">
                <Heart className="w-3.5 h-3.5" />
                {lang === 'pt'
                  ? 'Nossa História • Desde 2006'
                  : 'Our Story • Since 2006'}
              </span>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#2d2613]/85 leading-relaxed">
              <p>
                {lang === 'pt' ? (
                  <>
                    A <strong>SERVIH</strong> nasceu de um propósito claro: uma
                    empresa não precisa escolher entre crescer e fazer o bem —
                    ela pode crescer justamente para servir mais. Nossa jornada
                    começou em <strong>17 de fevereiro de 2006</strong>,
                    levando capacitação e oportunidades acessíveis a centenas de
                    famílias.
                  </>
                ) : (
                  <>
                    <strong>SERVIH</strong> was born from a clear purpose: a
                    company does not have to choose between growing and doing
                    good — it can grow precisely to serve more. Our journey
                    began on <strong>February 17, 2006</strong>.
                  </>
                )}
              </p>
              <p>
                {lang === 'pt' ? (
                  <>
                    Inspirados pelo símbolo da <strong>abelha</strong> — que
                    trabalha em equipe, constrói com excelência e poliniza vida
                    por onde passa —, selecionamos produtos que trazem{' '}
                    <strong>elegância e conforto para o seu lar</strong>,
                    enquanto parte dos recursos apoia projetos sociais e
                    iniciativas no Brasil, em Portugal e em Moçambique.
                  </>
                ) : (
                  <>
                    Inspired by the <strong>honeybee</strong> — a symbol of
                    craft, diligence, and life-giving purpose — every piece we
                    curate brings warmth and elegance into your home while
                    supporting community initiatives in Brazil, Portugal, and
                    Mozambique.
                  </>
                )}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#daab21]/25 flex justify-end">
              <button
                onClick={onCloseStory}
                className="bg-[#daab21] hover:bg-[#c59815] text-[#2d2613] text-xs font-semibold px-6 py-2.5 rounded-lg cursor-pointer"
              >
                {lang === 'pt' ? 'Fechar' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Contact Modal */}
      {isContactOpen && (
        <div
          onClick={onCloseContact}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#fdfbf7] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#daab21]/35 relative animate-text-blur-in"
          >
            <button
              onClick={onCloseContact}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#f9f5e8] hover:bg-[#daab21]/25 text-[#2d2613] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/logo/symbol-yellow.png"
                alt="Servih"
                className="h-8 w-auto"
              />
              <h3 className="text-xl font-semibold text-[#2d2613]">
                {lang === 'pt' ? 'Fale com a Equipe Servih' : 'Contact Servih'}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#786b4c] mb-6 leading-relaxed">
              {lang === 'pt'
                ? 'Atendimento rápido e humanizado no Brasil e em Portugal para tirar suas dúvidas ou acompanhar seu pedido.'
                : 'Direct support in Brazil and Portugal to help you choose the right essentials for your home.'}
            </p>

            <div className="space-y-3.5 text-sm">
              <WhatsAppLink
                href="https://wa.me/5575988162781"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#f9f5e8] hover:bg-[#daab21]/25 border border-[#daab21]/25 transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium text-[#2d2613]">
                  <Phone className="w-4 h-4 text-[#b58912]" />
                  🇧🇷 WhatsApp Brasil: +55 (75) 98816-2781
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#b58912]" />
              </WhatsAppLink>

              <WhatsAppLink
                href="https://wa.me/351917558100"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#f9f5e8] hover:bg-[#daab21]/25 border border-[#daab21]/25 transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium text-[#2d2613]">
                  <Phone className="w-4 h-4 text-[#b58912]" />
                  🇵🇹 WhatsApp Portugal: +351 917 558 100
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#b58912]" />
              </WhatsAppLink>

              <a
                href="mailto:servih.r@gmail.com"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#f9f5e8] hover:bg-[#daab21]/25 border border-[#daab21]/25 transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium text-[#2d2613]">
                  <Mail className="w-4 h-4 text-[#b58912]" />
                  servih.r@gmail.com
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#b58912]" />
              </a>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f9f5e8]/60 text-xs text-[#786b4c]">
                <MapPin className="w-4 h-4 text-[#b58912] shrink-0 mt-0.5" />
                <span>
                  Comunidade Riacho da Lama, 9978 — Bairro Marculina, Laje -
                  Bahia, CEP 45490-000
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
