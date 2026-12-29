import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, User, X } from 'lucide-react';
import { Lang, PLATFORM_PRODUCTS } from '../data/content';
import { EnjazLogoMark } from './IconsAndLogo';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenAuth: (mode: 'signin' | 'signup' | 'demo') => void;
  onOpenPricing: () => void;
}

export function Header({ lang, onToggleLang, onOpenAuth, onOpenPricing }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<'products' | 'solutions' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<'products' | 'solutions' | null>('products');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const t = {
    brand: 'ENJAZ FORCE',
    products: lang === 'en' ? 'Products' : 'المنتجات',
    employees: lang === 'en' ? 'Digital Employees' : 'الموظفون الرقميون',
    solutions: lang === 'en' ? 'Solutions' : 'الحلول',
    integrations: lang === 'en' ? 'Integrations' : 'التكاملات',
    pricing: lang === 'en' ? 'Pricing' : 'الأسعار',
    resources: lang === 'en' ? 'Resources' : 'المصادر',
    signIn: lang === 'en' ? 'Sign In' : 'دخول',
    startFree: lang === 'en' ? 'Start for Free' : 'ابدأ مجاناً',
    langSwitch: lang === 'en' ? 'العربية' : 'EN',
  };

  const scrollTo = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-[#14191D]"
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Zone 1: Mobile Menu + Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#14191D] hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669]"
          >
            <EnjazLogoMark className="w-8 h-8 shrink-0" />
            <span className="font-bold tracking-tight text-[17px] text-[#14191D]">
              {t.brand}
            </span>
          </a>
        </div>

        {/* Zone 2: Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-5 text-[14px] font-semibold text-[#14191D]">
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
              aria-expanded={openMenu === 'products'}
              className="flex items-center gap-1 py-2 whitespace-nowrap shrink-0 hover:text-[#059669] transition-colors cursor-pointer"
            >
              <span>{t.products}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'products' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'products' && (
              <div className="absolute top-full start-0 mt-2 w-[350px] rounded-2xl bg-white text-[#14191D] border border-slate-200 shadow-[0_22px_50px_rgba(3,45,96,0.16)] p-2 animate-panel-in">
                {PLATFORM_PRODUCTS.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => scrollTo('platform')}
                    className="w-full text-start px-3.5 py-2.5 rounded-xl hover:bg-[#E8F2EC] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold text-sm text-[#14191D] group-hover:text-[#059669]">
                        {product.title[lang]}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                        {product.index}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {product.tagline[lang]}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => scrollTo('how-it-works')}
            className="py-2 whitespace-nowrap shrink-0 hover:text-[#059669] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'How It Works' : 'كيف نعمل'}
          </button>

          <button
            type="button"
            onClick={onOpenPricing}
            className="py-2 whitespace-nowrap shrink-0 hover:text-[#059669] transition-colors cursor-pointer"
          >
            {t.pricing}
          </button>

          <button
            type="button"
            onClick={() => scrollTo('faq')}
            className="py-2 whitespace-nowrap shrink-0 hover:text-[#059669] transition-colors cursor-pointer"
          >
            {t.resources}
          </button>
        </nav>

        {/* Zone 3: Language + Sign In + Pill CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold text-[#14191D] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{t.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-[#14191D] hover:bg-slate-100 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span className="hidden md:inline">{t.signIn}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-full bg-[#059669] text-white hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            {t.startFree}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 h-[calc(100vh-4rem)] bg-white text-[#14191D] border-t border-slate-200 overflow-y-auto z-50 animate-panel-in">
          <div className="px-5 py-6 space-y-4">
            <div className="border-b border-slate-100 pb-4">
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === 'products' ? null : 'products')}
                className="w-full flex items-center justify-between py-2 text-base font-bold cursor-pointer"
              >
                <span>{t.products}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'products' && (
                <div className="mt-2 space-y-1 ps-2">
                  {PLATFORM_PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => scrollTo('platform')}
                      className="block w-full text-start py-2 text-sm text-slate-600 hover:text-[#059669] cursor-pointer"
                    >
                      {p.title[lang]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('how-it-works')}
              className="block w-full text-start py-2 text-base font-bold border-b border-slate-100 pb-4 cursor-pointer"
            >
              {lang === 'en' ? 'How It Works' : 'كيف نعمل'}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPricing();
              }}
              className="block w-full text-start py-2 text-base font-bold border-b border-slate-100 pb-4 cursor-pointer"
            >
              {t.pricing}
            </button>

            <button
              type="button"
              onClick={() => scrollTo('faq')}
              className="block w-full text-start py-2 text-base font-bold border-b border-slate-100 pb-4 cursor-pointer"
            >
              {t.resources}
            </button>

            <div className="pt-4 grid grid-cols-1 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signin');
                }}
                className="w-full py-3 rounded-full border border-slate-300 text-sm font-bold text-[#14191D] hover:bg-slate-50 cursor-pointer"
              >
                {t.signIn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="w-full py-3 rounded-full bg-[#059669] text-sm font-bold text-white hover:bg-[#047857] cursor-pointer"
              >
                {t.startFree}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
