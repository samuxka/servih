import { ArrowLeft, Globe, ShieldCheck } from 'lucide-react';
import type { Language } from '../data/types';

const sections = [
  {
    pt: ['1. Quem somos', 'A Servih é responsável pelo tratamento dos dados pessoais utilizados neste site para as finalidades descritas nesta política. Para assuntos de privacidade, escreva para servih.r@gmail.com.'],
    en: ['1. Who we are', 'Servih is responsible for processing personal data used on this website for the purposes described in this policy. For privacy matters, contact servih.r@gmail.com.'],
  },
  {
    pt: ['2. Dados que podemos tratar', 'Ao entrar em contato ou solicitar um pedido, você pode fornecer nome, telefone, e-mail e informações sobre os produtos desejados. Ao acessar o site, o provedor de hospedagem pode registrar dados técnicos, como endereço IP, data, horário e informações do navegador.'],
    en: ['2. Data we may process', 'When contacting us or requesting an order, you may provide your name, phone number, email and product details. When you visit the site, the hosting provider may record technical data such as IP address, date, time and browser information.'],
  },
  {
    pt: ['3. Para que usamos os dados', 'Utilizamos os dados para responder a solicitações, atender pedidos, prestar suporte e proteger o funcionamento do site. Conforme a finalidade, o tratamento pode se apoiar na execução de contrato ou em procedimentos preliminares, no cumprimento de obrigações legais, no legítimo interesse ou no consentimento, quando aplicável.'],
    en: ['3. How we use data', 'We use data to respond to requests, process orders, provide support and protect the website. Depending on the purpose, processing may rely on contract performance or pre-contractual steps, legal obligations, legitimate interests or consent where applicable.'],
  },
  {
    pt: ['4. Compartilhamento e serviços externos', 'Dados podem ser compartilhados com prestadores necessários ao atendimento e à operação do site, como hospedagem e serviços de comunicação, ou com autoridades quando exigido por lei. Ao finalizar uma solicitação pelo WhatsApp, você será direcionado ao serviço, sujeito à política de privacidade dele. Se você acessar o site por um link de vendedor, o navegador lembra a origem durante a sessão. Ao abrir o WhatsApp, registramos um código, o vendedor e o horário da indicação para relacioná-la a um eventual pedido. O site também utiliza recursos externos, como fontes e imagens, que podem receber dados técnicos da conexão.'],
    en: ['4. Sharing and external services', 'Data may be shared with providers needed for support and website operation, such as hosting and communication services, or with authorities when legally required. If you send a request through WhatsApp, its privacy policy applies to that service. If you visit through a seller’s link, the browser remembers the referral for the session. When you open WhatsApp, we record a code, the seller and the referral time to link it to a potential order. The site also uses external resources such as fonts and images, which may receive technical connection data.'],
  },
  {
    pt: ['5. Armazenamento e segurança', 'Os dados são mantidos pelo período necessário às finalidades informadas e às obrigações legais aplicáveis. Adotamos medidas de proteção compatíveis com o tratamento. O envio de dados pela internet envolve riscos, e nenhum sistema oferece segurança absoluta.'],
    en: ['5. Retention and security', 'Data is retained for as long as needed for the stated purposes and applicable legal obligations. We use safeguards appropriate to the processing. Internet transmissions involve risks, and no system offers absolute security.'],
  },
  {
    pt: ['6. Seus direitos', 'Nos termos da Lei Geral de Proteção de Dados (LGPD), você pode solicitar confirmação do tratamento, acesso, correção, informações sobre compartilhamento, portabilidade e, quando cabível, anonimização, bloqueio ou eliminação. Também pode revogar o consentimento e apresentar oposição nas hipóteses legais. Algumas solicitações estão sujeitas a condições e à verificação de identidade.'],
    en: ['6. Your rights', 'Under Brazil’s General Data Protection Law (LGPD), you may request confirmation of processing, access, correction, sharing information, portability and, where applicable, anonymization, blocking or deletion. You may also withdraw consent or object under the conditions provided by law. Identity verification may be required.'],
  },
  {
    pt: ['7. Contato e atualizações', 'Para exercer seus direitos ou tirar dúvidas, envie uma mensagem para servih.r@gmail.com com o assunto “Privacidade”. Você também pode consultar a Agência Nacional de Proteção de Dados (ANPD). Esta política pode ser atualizada para refletir mudanças no site ou na legislação.'],
    en: ['7. Contact and updates', 'To exercise your rights or ask questions, email servih.r@gmail.com with the subject “Privacy”. You may also consult Brazil’s National Data Protection Agency (ANPD). This policy may be updated to reflect changes to the site or legislation.'],
  },
] as const;

export function PrivacyPage({ lang, setLang, onBack }: {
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
          <ShieldCheck size={16} /> {pt ? 'Privacidade e dados' : 'Privacy and data'}
        </span>
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">{pt ? 'Política de Privacidade' : 'Privacy Policy'}</h1>
        <p className="mt-4 leading-relaxed text-[#786b4c]">{pt
          ? 'Conheça como a Servih trata seus dados pessoais e como exercer seus direitos ao usar nosso site.'
          : 'Learn how Servih handles your personal data and how to exercise your rights when using our website.'}</p>
      </div>
      <div className="space-y-8">
        {sections.map(section => <section key={section.pt[0]}>
          <h2 className="mb-3 text-xl font-semibold">{section[lang][0]}</h2>
          <p className="leading-7 text-[#594e35]">{section[lang][1]}</p>
        </section>)}
      </div>
      <div className="mt-10 flex flex-wrap gap-4 border-t border-[#daab21]/30 pt-6 text-sm font-semibold">
        <a className="text-[#805e00] underline" href="mailto:servih.r@gmail.com">servih.r@gmail.com</a>
        <a className="text-[#805e00] underline" href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares"
          target="_blank" rel="noreferrer">ANPD</a>
        <a className="text-[#805e00] underline" href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
          target="_blank" rel="noreferrer">LGPD</a>
      </div>
    </article>
  </main>;
}
