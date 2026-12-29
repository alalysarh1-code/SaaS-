import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, Lang } from '../data/content';
import { EnjazLogoMark } from './IconsAndLogo';

interface FaqAndFooterProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenAuth: (mode: 'signin' | 'signup' | 'demo') => void;
  onOpenPricing: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function FaqAndFooter({
  lang,
  onToggleLang,
  onOpenAuth,
  onOpenPricing,
  onOpenLegal,
}: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SECTION 14A — FAQ */}
      <section id="faq" className="bg-[#F3F7FD] py-20 lg:py-24 border-b border-slate-200/80 reveal-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#1D5EFF]">
              {lang === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
              {lang === 'en'
                ? 'Answers Before You Deploy.'
                : 'إجابات واضحة قبل إطلاق فريقك الرقمي.'}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-base font-semibold text-[#071426]">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D5EFF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed animate-panel-in">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 14B — FOOTER */}
      <footer className="bg-[#050F1D] text-slate-300 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <EnjazLogoMark className="w-8 h-8" />
                <span className="font-bold tracking-tight text-lg">ENJAZ FORCE</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                {lang === 'en'
                  ? 'An enterprise AI Digital Workforce platform for discovering, customizing, and supervising digital employees alongside CRM and connected tools.'
                  : 'منصة مؤسسية للقوى العاملة الرقمية تساعد الشركات على اكتشاف وتخصيص وإدارة الموظفين الرقميين مع نظام CRM وأدوات الأعمال المتصلة.'}
              </p>
              <button
                type="button"
                onClick={onToggleLang}
                className="text-xs font-semibold text-[#7DD3FC] hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'عرض الصفحة بالعربية (RTL)' : 'View page in English (LTR)'}
              </button>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-semibold text-white">
                {lang === 'en' ? 'Products' : 'المنتجات'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button type="button" onClick={() => scrollTo('marketplace')} className="hover:text-white cursor-pointer">
                    ENJAZ Workforce
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('crm')} className="hover:text-white cursor-pointer">
                    ENJAZ CRM
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('platform')} className="hover:text-white cursor-pointer">
                    ENJAZ Agent Studio
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('integrations')} className="hover:text-white cursor-pointer">
                    ENJAZ Connect
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-semibold text-white">
                {lang === 'en' ? 'Solutions' : 'الحلول'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button type="button" onClick={() => scrollTo('industries')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Healthcare' : 'الرعاية الصحية'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('industries')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Retail & E-commerce' : 'التجزئة والتجارة'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('industries')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Hospitality' : 'الضيافة والمطاعم'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('industries')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Manufacturing' : 'التصنيع'}
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-semibold text-white">
                {lang === 'en' ? 'Resources' : 'المصادر'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button type="button" onClick={() => scrollTo('demo')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Product Walkthrough' : 'جولة المنتج'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('integrations')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Integrations' : 'التكاملات'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenPricing} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Pricing' : 'الأسعار'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('faq')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'FAQ' : 'الأسئلة الشائعة'}
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-semibold text-white">
                {lang === 'en' ? 'Company & Support' : 'الشركة والدعم'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button type="button" onClick={() => scrollTo('security')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Security & Governance' : 'الأمان والحوكمة'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollTo('stories')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Customer Stories' : 'قصص العملاء'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenAuth('demo')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Contact & Demo' : 'التواصل وحجز عرض'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenAuth('signin')} className="hover:text-white cursor-pointer">
                    {lang === 'en' ? 'Sign In' : 'تسجيل الدخول'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} ENJAZ FORCE.{' '}
              {lang === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-slate-300 cursor-pointer"
              >
                {lang === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-slate-300 cursor-pointer"
              >
                {lang === 'en' ? 'Terms of Service' : 'شروط الاستخدام'}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
