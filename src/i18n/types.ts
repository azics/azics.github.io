export type Lang = 'en' | 'ru' | 'uz';
export const langs: { code: Lang; label: string; path: string; locale: string }[] = [
  { code: 'en', label: 'EN', path: '/', locale: 'en_US' },
  { code: 'ru', label: 'RU', path: '/ru/', locale: 'ru_RU' },
  { code: 'uz', label: 'UZ', path: '/uz/', locale: 'uz_UZ' },
];
export interface Dict {
  title: string; description: string;
  nav: { aria: string; home: string; products: string; services: string; how: string; about: string; faq: string; message: string; langAria: string };
  hero: { eyebrow: string; h1: [string, string, string, string]; copy: string; products: string; services: string; telegram: string; artAria: string; artLabel: [string, string]; artFoot: string };
  status: { made: string; founder: string; products: string };
  board: { title: string; today: string; rooms: string; guests: string; payments: string; settings: string; month: string; guest: string };
  prod: {
    eyebrow: string; h2: [string, string]; lead: string;
    mehmonly: { idx: string; text: string; chips: string[]; cta: string; meta: string; label: [string, string] };
    lnkr: { idx: string; text: string; chips: string[]; cta: string; aria: string; biz: string; links: [string, string, string]; clicks: string };
    pulify: { idx: string; text: string; chips: string[]; cta: string; aria: string; bot: string; wallet: string; available: string; balance: string; added: string; cat: string; actions: [string, string, string] };
    soon: { idx: string; title: string; text: string; cta: string };
  };
  svc: { eyebrow: string; h2: [string, string]; lead: string; items: { idx: string; title: string; text: string }[]; paid: string; amount: string; req: string; agent: string; foot: string; cta: string; sub: string };
  how: { eyebrow: string; h2: string; lead: string; steps: { idx: string; title: string; text: string }[] };
  about: { eyebrow: string; h2: [string, string]; text: string; path: { title: string; text: string }[] };
  consult: { eyebrow: string; h2: string; text: string; cta: string };
  faq: { eyebrow: string; h2: [string, string]; items: { q: string; a: string }[] };
  footer: { eyebrow: string; h2: string; who: string; copy: string };
}
