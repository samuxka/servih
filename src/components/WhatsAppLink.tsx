import { useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';
import { apiUrl } from '../data/publicCatalog';

const storageKey = 'servih:affiliate-referral';
const referralPattern = /^[a-f\d]{24}$/i;

export function rememberReferral() {
  const referral = new URLSearchParams(window.location.search).get('ref');
  if (referral && referralPattern.test(referral)) {
    try { sessionStorage.setItem(storageKey, referral); } catch { /* Storage may be disabled. */ }
  }
}

function getReferral() {
  const referral = new URLSearchParams(window.location.search).get('ref');
  if (referral && referralPattern.test(referral)) return referral;
  try { return sessionStorage.getItem(storageKey); } catch { return null; }
}

export function WhatsAppLink({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const [busy, setBusy] = useState(false);

  async function openContact(event: MouseEvent<HTMLAnchorElement>) {
    const referral = getReferral();
    if (!referral || !href) return;

    event.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch(apiUrl + '/affiliates/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referral }),
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error('Indicação indisponível');
      const { sellerName } = await response.json();
      if (typeof sellerName !== 'string' || !sellerName.trim()) throw new Error('Vendedor indisponível');
      const url = new URL(href);
      const message = url.searchParams.get('text') || 'Olá! Gostaria de falar com a Servih.';
      url.searchParams.set('text', `${message}\n\nIndicado por: ${sellerName}`);
      window.location.assign(url.href);
    } catch {
      if (window.confirm('Não foi possível registrar a indicação. Deseja continuar para o WhatsApp sem a indicação?')) {
        window.location.assign(href);
      }
    } finally {
      setBusy(false);
    }
  }

  return <a {...props} href={href} aria-busy={busy || undefined} onClick={openContact}>{children}</a>;
}
