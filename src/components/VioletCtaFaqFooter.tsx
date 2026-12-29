import { Minus, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, Lang } from '../data/content';
import { EnjazLogoMark } from './IconsAndLogo';

interface VioletCtaFaqFooterProps {
  lang: Lang;
  onToggleLang: () => void;
  onStartFree: () => void;
  onBookDemo: () => void;
  onOpenPricing: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function VioletCtaFaqFooter({
  lang,
  onToggleLang,
  onStartFree,
  onBookDemo,
  onOpenPricing,
  onOpenLegal,
}: VioletCtaFaqFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* VIBRANT VIOLET FINAL CTA (Matching Screenshot 2!) */}
      <section className="relative violet-cta-bg text-white pt-24 pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Restrained subtle floating accents */}
        <Sparkles
          className="hidden sm:block absolute top-14 start-14 w-9 h-9 text-[#F3DE9B]/90 animate-float-slow pointer-events-none"
          aria-hidden="true"
        />
        <Sparkles
          className="hidden sm:block absolute bottom-28 end-16 w-7 h-7 text-[#F3DE9B]/80 animate-float-delayed pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
            {lang === 'en'
              ? 'Build Your Digital Workforce Today'
              : 'ابدأ ببناء قوتك العاملة الرقمية'}
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
            {lang === 'en'
              ? 'Start transforming how your business operates with intelligent digital employees under your control.'
              : 'ابدأ بتطوير عمليات مؤسستك عبر موظفين رقميين متخصصين يعملون ضمن قواعدك وإشرافك الكامل.'}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onStartFree}
              className="px-8 py-3.5 rounded-full bg-white text-[#14191D] text-sm sm:text-base font-bold hover:bg-[#EAF2EE] transition-colors cursor-pointer shadow-[0_12px_32px_rgba(32,10,74,0.28)]"
            >
              {lang === 'en' ? 'Start for Free' : 'ابدأ مجاناً'}
            </button>
            <button
              type="button"
              onClick={onBookDemo}
              className="px-8 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Book a Demo' : 'احجز عرضاً تعريفياً'}
            </button>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-white/85">
            {lang === 'en'
              ? 'No credit card required · Full human approval controls built in'
              : 'بدون تعقيد · مسارات اعتماد بشري مدمجة منذ اليوم الأول'}
          </p>
        </div>

        {/* Iconic Smooth Curved White Arch Divider (Matching Screenshot 2!) */}
        <div className="absolute bottom-0 inset-x-0 h-14 sm:h-20 overflow-hidden pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path d="M0,120 L0,84 Q720,-32 1440,84 L1440,120 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* CRISP WHITE FAQ ACCORDION (Matching Screenshot 2!) */}
      <section id="faq" className="bg-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-[#14191D] tracking-tight">
            {lang === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}
          </h2>

          <div className="mt-10 divide-y divide-slate-200 border-b border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#14191D] group-hover:text-[#059669] transition-colors">
                      {item.q[lang]}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#EAF2EE] text-[#059669] flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-3xl animate-panel-in">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEEP ROYAL NAVY FOOTER (Matching Screenshot 2!) */}
      <footer className="bg-[#14191D] text-white pt-14 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <EnjazLogoMark className="w-8 h-8" />
                <span className="font-bold text-lg tracking-tight">ENJAZ FORCE</span>
              </div>
              <p className="text-sm text-[#CDD8D2] leading-relaxed max-w-sm">
                {lang === 'en'
                  ? 'An enterprise AI Digital Workforce platform connecting specialized digital employees, CRM, workflows, and channels under your rules.'
                  : 'منصة مؤسسية للقوى العاملة الرقمية تجمع الموظفين الرقميين المتخصصين ونظام CRM وسير العمل والقنوات تحت إشرافك الكامل.'}
              </p>
              <button
                type="button"
                onClick={onToggleLang}
                className="px-4 py-2 rounded-full border border-white/30 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
              >
                {lang === 'en' ? 'العربية (RTL)' : 'English (LTR)'}
              </button>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Products' : 'المنتجات'}</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#CDD8D2]">
                <li><button type="button" onClick={() => scrollTo('platform')} className="hover:text-white cursor-pointer">ENJAZ Platform</button></li>
                <li><button type="button" onClick={() => scrollTo('how-it-works')} className="hover:text-white cursor-pointer">{lang === 'en' ? 'How It Works' : 'كيف نعمل'}</button></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Resources' : 'المصادر'}</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#CDD8D2]">
                <li><button type="button" onClick={() => scrollTo('top')} className="hover:text-white cursor-pointer">{lang === 'en' ? 'Live Demo' : 'العرض التفاعلي'}</button></li>
                <li><button type="button" onClick={onOpenPricing} className="hover:text-white cursor-pointer">{lang === 'en' ? 'Pricing' : 'الأسعار'}</button></li>
                <li><button type="button" onClick={() => scrollTo('faq')} className="hover:text-white cursor-pointer">{lang === 'en' ? 'FAQ' : 'الأسئلة الشائعة'}</button></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-sm font-bold text-white">{lang === 'en' ? 'Company' : 'الشركة'}</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#CDD8D2]">
                <li><button type="button" onClick={onBookDemo} className="hover:text-white cursor-pointer">{lang === 'en' ? 'Contact & Demo' : 'التواصل وحجز عرض'}</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D6C58B]">
            <p>
              © {new Date().getFullYear()} ENJAZ FORCE.{' '}
              {lang === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
            </p>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => onOpenLegal('privacy')} className="underline hover:text-white cursor-pointer">
                {lang === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'}
              </button>
              <button type="button" onClick={() => onOpenLegal('terms')} className="underline hover:text-white cursor-pointer">
                {lang === 'en' ? 'Terms of Service' : 'شروط الاستخدام'}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
