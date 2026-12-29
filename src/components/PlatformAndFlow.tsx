import { ArrowLeft, ArrowRight, Bot, Check, GitBranch, Layers, SlidersHorizontal, Users } from 'lucide-react';
import { EMPLOYEE_AVATARS, Lang, PLATFORM_PRODUCTS, HOW_IT_WORKS_STEPS } from '../data/content';
import { AvatarImage } from './IconsAndLogo';

interface PlatformAndFlowProps {
  lang: Lang;
  onStartFree: () => void;
  onOpenDemo: () => void;
}

export function PlatformAndFlow({ lang, onStartFree, onOpenDemo }: PlatformAndFlowProps) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <>
      {/* SECTION 05 — THE ENJAZ PLATFORM */}
      <section id="platform" className="bg-[#F3F7FD] py-20 lg:py-28 border-b border-slate-200/80 reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#1D5EFF]">
              {lang === 'en' ? 'The ENJAZ Platform' : 'منظومة ENJAZ المتكاملة'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#071426] tracking-tight leading-tight">
              {lang === 'en'
                ? 'One Platform. A Complete Digital Workforce.'
                : 'منصة واحدة. قوة عمل رقمية متكاملة.'}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {lang === 'en'
                ? 'Four modular layers built to work seamlessly together—or let you adopt only the workforce and connectivity components your organization needs today.'
                : 'أربع طبقات معيارية متناغمة صُممت للعمل معاً بسلاسة، أو لإتاحة اختيار المكونات التي تحتاجها مؤسستك اليوم والتوسع لاحقاً.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PLATFORM_PRODUCTS.map((product) => {
              const isWorkforce = product.id === 'workforce';
              const isCrm = product.id === 'crm';
              const isStudio = product.id === 'studio';

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-[0_18px_40px_rgba(7,20,38,0.08)]"
                >
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-white"
                        style={{ backgroundColor: product.accent }}
                      >
                        {isWorkforce && <Users className="w-5 h-5" />}
                        {isCrm && <Layers className="w-5 h-5" />}
                        {isStudio && <Bot className="w-5 h-5" />}
                        {!isWorkforce && !isCrm && !isStudio && <GitBranch className="w-5 h-5" />}
                      </span>
                      <span className="text-xs font-mono text-slate-400 tabular-nums">
                        {lang === 'en' ? `Product ${product.index}` : `المنتج ${product.index}`}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold text-[#071426] tracking-tight">
                      {product.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#1D5EFF]" style={{ color: isStudio ? '#6D28D9' : product.accent }}>
                      {product.tagline[lang]}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {product.description[lang]}
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {product.capabilities[lang].map((cap, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: product.accent }} />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Product Visual Preview Band (Animated Micro-Scene per Product) */}
                  <div
                    className={`px-7 py-5 border-t overflow-hidden relative ${
                      isWorkforce
                        ? 'bg-[#071426] text-white border-[#0C1F3A]'
                        : isCrm
                          ? 'bg-[#F0FAFC] text-[#071426] border-[#D7F0F5]'
                          : isStudio
                            ? 'bg-[#F5F2FF] text-[#071426] border-[#E4DCFF]'
                            : 'bg-slate-900 text-white border-slate-800'
                    }`}
                  >
                    {isWorkforce && (
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex -space-x-2 rtl:space-x-reverse">
                          {(['support', 'sales', 'marketing', 'accounting'] as const).map((k) => (
                            <AvatarImage
                              key={k}
                              src={EMPLOYEE_AVATARS[k]}
                              alt={k}
                              className="w-10 h-10 rounded-full border-2 border-[#071426] transition-transform duration-300 hover:-translate-y-1"
                            />
                          ))}
                        </div>
                        <div className="text-end">
                          <div className="text-xs font-semibold text-white">
                            {lang === 'en' ? 'Marketplace Roster Preview' : 'معاينة فريق السوق الرقمي'}
                          </div>
                          <div className="text-[11px] text-[#7DD3FC]">
                            {lang === 'en' ? 'Supervise & assign roles centrally' : 'إشراف وتوزيع أدوار مركزي'}
                          </div>
                        </div>
                      </div>
                    )}

                    {isCrm && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-3 text-center">
                          {[
                            { label: lang === 'en' ? 'Leads' : 'العملاء المحتملون', val: '01' },
                            { label: lang === 'en' ? 'Opportunities' : 'الفرص', val: '02' },
                            { label: lang === 'en' ? 'Service Cases' : 'طلبات الخدمة', val: '03' },
                          ].map((stage) => (
                            <div
                              key={stage.val}
                              className="bg-white/95 rounded-xl p-2.5 border border-[#D7F0F5] shadow-xs"
                            >
                              <div className="text-[11px] font-mono text-[#0891B2] tabular-nums">{stage.val}</div>
                              <div className="text-xs font-semibold text-[#071426] mt-0.5 truncate">{stage.label}</div>
                            </div>
                          ))}
                        </div>
                        <div className="relative h-1.5 rounded-full bg-[#D7F0F5] overflow-hidden">
                          <div className="absolute top-0 start-4 h-full w-20 rounded-full bg-gradient-to-r from-transparent via-[#0891B2] to-transparent animate-relay-dot" />
                        </div>
                      </div>
                    )}

                    {isStudio && (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-medium text-[#5B21B6]">
                          <SlidersHorizontal className="w-4 h-4 shrink-0" />
                          <span>
                            {lang === 'en'
                              ? 'Instructions → Knowledge → Tools → Guardrails'
                              : 'التعليمات ← المعرفة ← الأدوات ← الضوابط'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenDemo}
                          className="text-xs font-semibold text-[#6D28D9] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {lang === 'en' ? 'Preview workflow' : 'معاينة المسار'}
                        </button>
                      </div>
                    )}

                    {!isWorkforce && !isCrm && !isStudio && (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="font-medium text-slate-200">
                            {lang === 'en'
                              ? 'Trigger → Digital Employee → Approval → Update'
                              : 'حدث ← موظف رقمي ← اعتماد ← تحديث'}
                          </span>
                          <span className="text-[11px] text-[#7DD3FC] whitespace-nowrap">
                            {lang === 'en' ? 'Live signal' : 'إشارة حية'}
                          </span>
                        </div>
                        <div className="relative h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div className="absolute top-0 start-4 h-full w-24 rounded-full bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent animate-relay-dot" />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — HOW ENJAZ WORKS */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200/80 reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-[#1D5EFF]">
              {lang === 'en' ? 'Simple Onboarding Flow' : 'رحلة تشغيل واضحة'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
              {lang === 'en'
                ? 'From Setup to Execution in Three Simple Steps.'
                : 'من الإعداد إلى التنفيذ في ثلاث خطوات بسيطة.'}
            </h2>
          </div>

          <div className="mt-14 relative">
            {/* Desktop connecting line */}
            <div
              className="hidden lg:block absolute top-8 inset-x-16 h-px bg-slate-200"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div key={item.step} className="relative flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-[#071426] text-white flex items-center justify-center font-mono text-lg font-semibold tabular-nums shadow-sm z-10">
                    {item.step}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#071426]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description[lang]}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-[#1D5EFF]">
                    {item.highlight[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={onStartFree}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D5EFF] hover:bg-[#154AE0] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>{lang === 'en' ? 'Start Setting Up Your Team' : 'ابدأ بتهيئة فريقك الرقمي'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
