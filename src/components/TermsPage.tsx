import { ArrowLeft, Globe, FileText } from 'lucide-react';
import type { Language } from '../data/types';

const sections = [
  {
    pt: ['1. Uso do site', 'Este site apresenta os produtos da Servih e permite consultar o catálogo e iniciar uma solicitação de compra. Utilize o site de forma lícita e forneça informações verdadeiras ao entrar em contato.'],
    en: ['1. Using the website', 'This website presents Servih products and lets you browse the catalog and start a purchase request. Use the site lawfully and provide accurate information when contacting us.'],
  },
  {
    pt: ['2. Produtos e preços', 'As imagens ilustram os produtos e podem apresentar diferenças de cor conforme a tela. Consulte as características, a disponibilidade e o preço antes de concluir a compra. Quando o preço estiver oculto, solicite uma cotação à equipe. As ofertas e informações fornecidas serão respeitadas conforme a legislação aplicável.'],
    en: ['2. Products and prices', 'Images illustrate the products and colors may vary by screen. Review product details, availability and price before completing a purchase. If a price is hidden, request a quote from our team. Offers and information will be honored as required by applicable law.'],
  },
  {
    pt: ['3. Pedidos e pagamento', 'A sacola permite enviar uma solicitação pelo WhatsApp. A equipe informará as condições de pagamento, o valor total e os custos de entrega antes da confirmação. Confira os dados do pedido e solicite a correção de eventuais erros.'],
    en: ['3. Orders and payment', 'The shopping bag lets you send a request via WhatsApp. Our team will provide payment terms, the total and delivery costs before confirmation. Review your order details and request any corrections.'],
  },
  {
    pt: ['4. Entrega', 'O prazo e as condições de entrega serão informados antes da contratação. Caso ocorra algum problema com a entrega, entre em contato para receber atendimento e exercer seus direitos.'],
    en: ['4. Delivery', 'Delivery times and conditions will be provided before purchase. If there is a delivery issue, contact us for assistance and to exercise your rights.'],
  },
  {
    pt: ['5. Arrependimento, trocas e garantia', 'Nas compras realizadas fora do estabelecimento comercial, quando aplicável a legislação brasileira, o consumidor pode exercer o direito de arrependimento em até 7 dias contados da assinatura ou do recebimento do produto ou serviço, conforme o caso. O pedido pode ser feito pelo mesmo canal da contratação ou por e-mail. Os valores pagos serão devolvidos nos termos da lei. Direitos relativos a defeitos e garantias legais permanecem assegurados.'],
    en: ['5. Withdrawal, exchanges and warranty', 'For purchases made outside a physical establishment where Brazilian law applies, consumers may withdraw within 7 days of signing or receiving the product or service, as applicable. Requests can be made through the original purchase channel or by email. Payments will be refunded according to law. Legal rights concerning defects and warranties remain protected.'],
  },
  {
    pt: ['6. Conteúdo e privacidade', 'As marcas, textos e imagens do site pertencem aos respectivos titulares. O tratamento de dados pessoais está descrito na Política de Privacidade.'],
    en: ['6. Content and privacy', 'Trademarks, text and images belong to their respective owners. Personal data processing is described in the Privacy Policy.'],
  },
  {
    pt: ['7. Atendimento e atualizações', 'Para dúvidas, reclamações ou cancelamentos, escreva para servih.r@gmail.com ou utilize o canal de atendimento usado na compra. Estes termos podem ser atualizados para refletir mudanças no site ou na legislação, preservados os direitos aplicáveis às compras já realizadas.'],
    en: ['7. Support and updates', 'For questions, complaints or cancellations, email servih.r@gmail.com or use the support channel used for your purchase. These terms may be updated to reflect changes to the site or legislation, while preserving rights applicable to completed purchases.'],
  },
] as const;

export function TermsPage({ lang, setLang, onBack }: {
  lang: Language; setLang: (lang: Language) => void; onBack: () => void;
}) {
  const pt = lang === 'pt';
  return <main className="min-h-screen bg-[#fdfbf7] text-[#2d2613]">
    <header className="border-b border-[#daab21]/25">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#b58912]">
          <ArrowLeft size={18} /> {pt ? 'Voltar' : 'Back'}
        </button>
        <span className="flex items-center gap-2 font-bold">
          <img src="/logo/symbol-yellow.png" alt="" className="h-8 w-auto" /> Servih
        </span>
        <button onClick={() => setLang(pt ? 'en' : 'pt')} aria-label={pt ? 'Switch to English' : 'Mudar para português'}
          className="inline-flex items-center gap-1 rounded-full border border-[#daab21]/40 px-3 py-1.5 text-xs font-semibold">
          <Globe size={14} /> {lang.toUpperCase()}
        </button>
      </div>
    </header>
    <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10 border-b border-[#daab21]/30 pb-8">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#f9f5e8] px-3 py-1 text-xs font-semibold text-[#786b4c]">
          <FileText size={16} /> {pt ? 'Informações legais' : 'Legal information'}
        </span>
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">{pt ? 'Termos de Serviço' : 'Terms of Service'}</h1>
        <p className="mt-4 leading-relaxed text-[#786b4c]">{pt
          ? 'Conheça as condições de uso do site e de solicitação de produtos da Servih.'
          : 'Learn the conditions for using the Servih website and requesting products.'}</p>
      </div>
      <div className="space-y-8">
        {sections.map(section => <section key={section.pt[0]}>
          <h2 className="mb-3 text-xl font-semibold">{section[lang][0]}</h2>
          <p className="leading-7 text-[#594e35]">{section[lang][1]}</p>
        </section>)}
      </div>
      <div className="mt-10 flex flex-wrap gap-4 border-t border-[#daab21]/30 pt-6 text-sm font-semibold">
        <a className="text-[#805e00] underline" href="mailto:servih.r@gmail.com">servih.r@gmail.com</a>
        <a className="text-[#805e00] underline" href="/politica-de-privacidade/">{pt ? 'Política de Privacidade' : 'Privacy Policy'}</a>
        <a className="text-[#805e00] underline" href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm"
          target="_blank" rel="noreferrer">Código de Defesa do Consumidor</a>
      </div>
    </article>
  </main>;
}
