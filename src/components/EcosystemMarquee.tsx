import { ReactNode } from 'react';
import { Lang } from '../data/content';

interface EcosystemMarqueeProps {
  lang: Lang;
}

interface BrandItem {
  id: string;
  name: string;
  colorText: string;
  logo: (suffix: string) => ReactNode;
}

const BRAND_ITEMS: BrandItem[] = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    colorText: '#1F1F1F',
    logo: (suffix) => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={`geminiGrad-${suffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="50%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#geminiGrad-${suffix})`}
          d="M14 2c.6 6.1 5.9 11.4 12 12-6.1.6-11.4 5.9-12 12-.6-6.1-5.9-11.4-12-12 6.1-.6 11.4-5.9 12-12Z"
        />
      </svg>
    ),
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    colorText: '#191919',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          fill="#D97757"
          d="M17.3 5h-3.4l7.2 18h3.4L17.3 5Zm-6.6 0L3.5 23h3.5l1.4-3.7h7.3l1.4 3.7h3.5L13.4 5h-2.7Zm-.9 11.3 2.3-6.2 2.3 6.2H9.8Z"
        />
      </svg>
    ),
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    colorText: '#5E5E5E',
    logo: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
        <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
        <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
        <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
      </svg>
    ),
  },
  {
    id: 'google',
    name: 'Google',
    colorText: '#3C4043',
    logo: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
        />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    colorText: '#128C7E',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="12" fill="#25D366" />
        <path
          fill="#FFFFFF"
          d="M14 6.8a7.1 7.1 0 0 0-6.1 10.7L7 21.2l3.8-.9a7.1 7.1 0 1 0 3.2-13.5Zm4.1 10c-.2.5-1 .9-1.4 1-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-.9-3.5-3.1-3.6-3.2-.1-.1-.9-1.1-.9-2.2 0-1 .5-1.6.7-1.8.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.6 1.4c0 .1.1.3 0 .4l-.3.4-.3.3c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.9 1.1.2.1.3.1.4-.1l.6-.7c.1-.2.3-.1.5-.1l1.4.7c.2.1.3.2.4.3 0 .1 0 .6-.2 1.1Z"
        />
      </svg>
    ),
  },
  {
    id: 'slack',
    name: 'Slack',
    colorText: '#4A154B',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          fill="#E01E5A"
          d="M7.2 17.5a2.1 2.1 0 1 1-2.1-2.1h2.1v2.1Zm1.1 0a2.1 2.1 0 1 1 4.2 0v5.3a2.1 2.1 0 1 1-4.2 0v-5.3Z"
        />
        <path
          fill="#36C5F0"
          d="M10.4 7.2a2.1 2.1 0 1 1 2.1-2.1v2.1h-2.1Zm0 1.1a2.1 2.1 0 1 1 0 4.2H5.1a2.1 2.1 0 1 1 0-4.2h5.3Z"
        />
        <path
          fill="#2EB67D"
          d="M20.8 10.4a2.1 2.1 0 1 1 2.1 2.1h-2.1v-2.1Zm-1.1 0a2.1 2.1 0 1 1-4.2 0V5.1a2.1 2.1 0 1 1 4.2 0v5.3Z"
        />
        <path
          fill="#ECB22E"
          d="M17.6 20.8a2.1 2.1 0 1 1-2.1 2.1v-2.1h2.1Zm0-1.1a2.1 2.1 0 1 1 0-4.2h5.3a2.1 2.1 0 1 1 0 4.2h-5.3Z"
        />
      </svg>
    ),
  },
  {
    id: 'telegram',
    name: 'Telegram',
    colorText: '#229ED9',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="12" fill="#26A5E4" />
        <path
          fill="#FFFFFF"
          d="m6.7 13.7 12.1-4.7c.6-.2 1.1.1.9 1l-2.1 9.7c-.1.7-.6.8-1.1.5l-3.1-2.3-1.5 1.4c-.2.2-.3.3-.6.3l.2-3.2 5.7-5.1c.2-.2 0-.3-.4-.1l-7 4.4-3-.9c-.7-.2-.7-.7.1-1Z"
        />
      </svg>
    ),
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    colorText: '#00A1E0',
    logo: () => (
      <svg viewBox="0 0 32 24" className="w-8 h-6 shrink-0" aria-hidden="true">
        <path
          fill="#00A1E0"
          d="M13.2 4.8a5.6 5.6 0 0 1 4.8-2.6c2.6 0 4.8 1.8 5.4 4.2a4.4 4.4 0 0 1 1.6-.3c2.5 0 4.5 2 4.5 4.5 0 2.4-1.9 4.4-4.3 4.5a3.7 3.7 0 0 1-3.3 2c-.6 0-1.2-.2-1.8-.5a4.4 4.4 0 0 1-4 2.5 4.3 4.3 0 0 1-3.5-1.8 3.6 3.6 0 0 1-1.9.5 3.7 3.7 0 0 1-3.6-2.9h-.3C3.9 14.9 1.5 12.6 1.5 9.8c0-2.6 2-4.8 4.6-5a5 5 0 0 1 4.5-2.8c1 0 1.9.3 2.6.8Z"
        />
      </svg>
    ),
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    colorText: '#33475B',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="15.5" cy="14.5" r="4.6" fill="none" stroke="#FF7A59" strokeWidth="2.8" />
        <line x1="15.5" y1="6.4" x2="15.5" y2="9.9" stroke="#FF7A59" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="15.5" cy="5" r="2.2" fill="#FF7A59" />
        <line x1="11.8" y1="12.1" x2="7.5" y2="9.4" stroke="#FF7A59" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="6.2" cy="8.6" r="1.9" fill="#FF7A59" />
        <line x1="19.3" y1="17.2" x2="22.1" y2="19.4" stroke="#FF7A59" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="23.2" cy="20.4" r="1.9" fill="#FF7A59" />
        <line x1="12.1" y1="17.5" x2="8.8" y2="20.7" stroke="#FF7A59" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="7.4" cy="21.9" r="2.3" fill="#FF7A59" />
      </svg>
    ),
  },
  {
    id: 'zapier',
    name: 'Zapier',
    colorText: '#201515',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <g stroke="#FF4A00" strokeWidth="2.9" strokeLinecap="round">
          <line x1="14" y1="4" x2="14" y2="24" />
          <line x1="4" y1="14" x2="24" y2="14" />
          <line x1="6.9" y1="6.9" x2="21.1" y2="21.1" />
          <line x1="21.1" y1="6.9" x2="6.9" y2="21.1" />
        </g>
        <circle cx="14" cy="14" r="3" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'make',
    name: 'Make',
    colorText: '#2B0A4E',
    logo: (suffix) => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={`makeGrad-${suffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D00CC" />
            <stop offset="100%" stopColor="#C026D3" />
          </linearGradient>
        </defs>
        <rect x="4" y="6" width="5" height="16" rx="1.6" fill={`url(#makeGrad-${suffix})`} transform="rotate(-12 6.5 14)" />
        <rect x="11.5" y="6" width="5" height="16" rx="1.6" fill={`url(#makeGrad-${suffix})`} transform="rotate(6 14 14)" />
        <rect x="19" y="6" width="5" height="16" rx="1.6" fill={`url(#makeGrad-${suffix})`} />
      </svg>
    ),
  },
  {
    id: 'stripe',
    name: 'Stripe',
    colorText: '#635BFF',
    logo: () => (
      <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="6" fill="#635BFF" />
        <path
          fill="#FFFFFF"
          d="M13.6 11.4c0-.7.6-1 1.6-1 1.4 0 3.2.4 4.6 1.2V8c-1.5-.6-3.1-.8-4.6-.8-3.8 0-6.3 2-6.3 5.3 0 5.1 7.1 4.3 7.1 6.5 0 .8-.7 1.1-1.8 1.1-1.5 0-3.5-.6-5-1.5v3.6c1.7.7 3.4 1.1 5 1.1 3.9 0 6.5-1.9 6.5-5.3 0-5.5-7.1-4.6-7.1-6.6Z"
        />
      </svg>
    ),
  },
];

export function EcosystemMarquee({ lang }: EcosystemMarqueeProps) {
  const copies = ['a', 'b'] as const;

  return (
    <section
      aria-label={lang === 'en' ? 'Connected Platforms and AI Models' : 'المنصات ونماذج الذكاء الاصطناعي'}
      className="bg-white border-y border-slate-200/80 py-10 lg:py-12 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-7">
        <p className="text-xs sm:text-sm font-semibold text-slate-600 tracking-wide">
          {lang === 'en'
            ? 'Designed to connect with leading AI models, channels, and business platforms'
            : 'مصممة للتكامل مع أبرز نماذج الذكاء الاصطناعي وقنوات التواصل ومنصات الأعمال'}
        </p>
      </div>

      {/* Forced LTR track guarantees continuous right-to-left visual motion in both AR & EN */}
      <div className="marquee-wrap relative w-full overflow-hidden" dir="ltr">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
          aria-hidden="true"
        />

        <div className="animate-marquee-rtl flex w-max items-center">
          {copies.map((copyKey) => (
            <div
              key={copyKey}
              aria-hidden={copyKey === 'b' ? true : undefined}
              className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5"
            >
              {BRAND_ITEMS.map((brand) => (
                <div
                  key={`${brand.id}-${copyKey}`}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-slate-200/85 shadow-[0_4px_16px_rgba(15,23,42,0.045)] shrink-0 select-none hover:border-slate-300 hover:shadow-[0_6px_22px_rgba(15,23,42,0.07)] transition-all"
                >
                  {brand.logo(copyKey)}
                  <span
                    style={{ color: brand.colorText }}
                    className="text-[15px] font-bold tracking-[-0.015em] whitespace-nowrap font-sans"
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
