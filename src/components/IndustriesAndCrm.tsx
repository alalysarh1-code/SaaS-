import { useState } from 'react';
import { BarChart3, Building2, Briefcase, Factory, HeartPulse, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { INDUSTRIES, Lang } from '../data/content';

interface IndustriesAndCrmProps {
  lang: Lang;
  onBookDemo: () => void;
}

type CrmView = 'pipeline' | 'accounts' | 'analytics';

export function IndustriesAndCrm({ lang, onBookDemo }: IndustriesAndCrmProps) {
  const [crmView, setCrmView] = useState<CrmView>('pipeline');

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'healthcare':
        return <HeartPulse className="w-5 h-5" />;
      case 'retail':
        return <ShoppingBag className="w-5 h-5" />;
      case 'hospitality':
        return <UtensilsCrossed className="w-5 h-5" />;
      case 'manufacturing':
        return <Factory className="w-5 h-5" />;
      case 'services':
        return <Briefcase className="w-5 h-5" />;
      default:
        return <Building2 className="w-5 h-5" />;
    }
  };

  return (
    <>
      {/* SECTION 09 — SOLUTIONS BY INDUSTRY */}
      <section id="industries" className="bg-[#F2F6F4] py-20 lg:py-24 border-b border-slate-200/80 reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#059669]">
              {lang === 'en' ? 'Solutions by Industry' : 'حلول مخصصة للقطاعات'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#111518] tracking-tight">
              {lang === 'en'
                ? 'AI Workforce Solutions for Every Industry.'
                : 'حلول القوى العاملة الرقمية لمختلف القطاعات.'}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {lang === 'en'
                ? 'Digital employees adapt to operational workflows across industries through custom knowledge, approved policies, and human review rules.'
                : 'يتكيّف الموظفون الرقميون مع سير العمل التشغيلي لكل قطاع عبر المعرفة المخصصة والسياسات المعتمدة وقواعد المراجعة البشرية.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, idx) => {
              const cardThemes = [
                { iconBg: 'bg-[#059669] text-white', surface: 'bg-white border-[#059669]/20 hover:border-[#059669]/50' },
                { iconBg: 'bg-[#B8860B] text-white', surface: 'bg-white border-[#B8860B]/25 hover:border-[#B8860B]/55' },
                { iconBg: 'bg-[#191E22] text-[#E5C158]', surface: 'bg-white border-slate-300 hover:border-[#191E22]/50' },
                { iconBg: 'bg-[#0F766E] text-white', surface: 'bg-white border-[#0F766E]/20 hover:border-[#0F766E]/50' },
                { iconBg: 'bg-[#6E3B16] text-[#FDE68A]', surface: 'bg-white border-[#6E3B16]/20 hover:border-[#6E3B16]/50' },
                { iconBg: 'bg-[#064E3B] text-[#D1FAE5]', surface: 'bg-white border-[#064E3B]/20 hover:border-[#064E3B]/50' },
              ];
              const theme = cardThemes[idx % cardThemes.length];
              return (
              <div
                key={industry.id}
                className={`rounded-2xl border ${theme.surface} p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)]`}
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl ${theme.iconBg} flex items-center justify-center shadow-xs`}>
                    {getIndustryIcon(industry.id)}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111518]">
                    {industry.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {industry.summary[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    {lang === 'en' ? 'Suggested starting roles: ' : 'الأدوار المقترحة للبداية: '}
                  </span>
                  {industry.roles[lang].join(' · ')}
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10 — ENTERPRISE CRM AND BUSINESS INTELLIGENCE */}
      <section id="crm" className="bg-white py-20 lg:py-24 border-b border-slate-200/80 reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#B8901F]">
                {lang === 'en' ? 'Optional Enterprise CRM Layer' : 'طبقة إدارة علاقات العملاء الاختيارية'}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#111518] tracking-tight">
                {lang === 'en'
                  ? 'Complete Visibility Across Your Business.'
                  : 'رؤية شاملة وواضحة عبر جميع أعمالك.'}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Adopt ENJAZ CRM when you want your sales pipeline, customer records, activities, and digital employees working inside a single workspace.'
                  : 'اعتمد ENJAZ CRM عندما ترغب في توحيد مسار المبيعات وسجلات العملاء والأنشطة والموظفين الرقميين في مساحة عمل واحدة.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl shrink-0">
              {[
                { id: 'pipeline' as const, label: lang === 'en' ? 'Sales Pipeline' : 'مسار المبيعات' },
                { id: 'accounts' as const, label: lang === 'en' ? 'Leads & Records' : 'العملاء والسجلات' },
                { id: 'analytics' as const, label: lang === 'en' ? 'Reports' : 'التقارير' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCrmView(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    crmView === tab.id
                      ? 'bg-white text-[#111518] shadow-sm'
                      : 'text-slate-600 hover:text-[#111518]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* CRM Workspace Preview Shell */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F7FAF8] overflow-hidden">
            <div className="px-6 py-3.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#111518]">
                {lang === 'en' ? 'ENJAZ CRM Interface Preview' : 'معاينة واجهة ENJAZ CRM'}
              </span>
              <span className="text-slate-500">
                {lang === 'en'
                  ? 'Illustrative placeholder records — not real customer metrics'
                  : 'سجلات نموذجية توضيحية — وليست أرقام عملاء فعلية'}
              </span>
            </div>

            <div className="p-6 animate-panel-in" key={crmView}>
              {crmView === 'pipeline' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      stage: lang === 'en' ? 'New Inquiries' : 'استفسارات جديدة',
                      items: [
                        { org: lang === 'en' ? 'Sample Retail Account A' : 'حساب تجزئة نموذجي أ', note: lang === 'en' ? 'Support workflow review' : 'مراجعة مسار الدعم' },
                        { org: lang === 'en' ? 'Sample Logistics Account B' : 'حساب لوجستي نموذجي ب', note: lang === 'en' ? 'Multi-branch inquiry' : 'استفسار متعدد الفروع' },
                      ],
                    },
                    {
                      stage: lang === 'en' ? 'Qualification & Discovery' : 'التأهيل والاستكشاف',
                      items: [
                        { org: lang === 'en' ? 'Sample Industrial Co.' : 'شركة صناعية نموذجية', note: lang === 'en' ? 'Brief prepared by Sales role' : 'تم إعداد الملخص رقمياً' },
                        { org: lang === 'en' ? 'Sample Services Group' : 'مجموعة خدمات نموذجية', note: lang === 'en' ? 'Scope checklist pending' : 'قائمة النطاق قيد المراجعة' },
                      ],
                    },
                    {
                      stage: lang === 'en' ? 'Human Approval & Proposal' : 'الاعتماد وتقديم العرض',
                      items: [
                        { org: lang === 'en' ? 'Sample Hospitality Brand' : 'علامة ضيافة نموذجية', note: lang === 'en' ? 'Awaiting director sign-off' : 'بانتظار توقيع المدير' },
                      ],
                    },
                  ].map((col) => (
                    <div key={col.stage} className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pb-2 border-b border-slate-200">
                        <span>{col.stage}</span>
                        <span className="font-mono tabular-nums text-slate-400">{col.items.length}</span>
                      </div>
                      {col.items.map((deal) => (
                        <div key={deal.org} className="bg-white rounded-xl border border-slate-200/80 p-4">
                          <div className="text-sm font-semibold text-[#111518]">{deal.org}</div>
                          <div className="mt-1 text-xs text-slate-500">{deal.note}</div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {crmView === 'accounts' && (
                <div className="overflow-x-auto bg-white rounded-xl border border-slate-200/80">
                  <table className="w-full text-start text-sm">
                    <thead className="border-b border-slate-200 text-xs text-slate-500">
                      <tr>
                        <th className="text-start font-semibold px-4 py-3">{lang === 'en' ? 'Record' : 'السجل'}</th>
                        <th className="text-start font-semibold px-4 py-3">{lang === 'en' ? 'Industry' : 'القطاع'}</th>
                        <th className="text-start font-semibold px-4 py-3">{lang === 'en' ? 'Assigned Workflow' : 'المسار المخصص'}</th>
                        <th className="text-start font-semibold px-4 py-3">{lang === 'en' ? 'Review State' : 'حالة المراجعة'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {[
                        {
                          name: lang === 'en' ? 'Sample Account 01' : 'حساب نموذجي 01',
                          ind: lang === 'en' ? 'Retail' : 'التجزئة',
                          wf: lang === 'en' ? 'Customer Support' : 'دعم العملاء',
                          state: lang === 'en' ? 'Draft ready' : 'المسودة جاهزة',
                        },
                        {
                          name: lang === 'en' ? 'Sample Account 02' : 'حساب نموذجي 02',
                          ind: lang === 'en' ? 'Manufacturing' : 'التصنيع',
                          wf: lang === 'en' ? 'Sales Qualification' : 'تأهيل المبيعات',
                          state: lang === 'en' ? 'Discovery' : 'استكشاف',
                        },
                        {
                          name: lang === 'en' ? 'Sample Account 03' : 'حساب نموذجي 03',
                          ind: lang === 'en' ? 'Professional Services' : 'الخدمات المهنية',
                          wf: lang === 'en' ? 'Billing Check' : 'مراجعة الفوترة',
                          state: lang === 'en' ? 'Manager review' : 'مراجعة المدير',
                        },
                      ].map((row) => (
                        <tr key={row.name} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3.5 font-semibold text-[#111518] whitespace-nowrap">{row.name}</td>
                          <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{row.ind}</td>
                          <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{row.wf}</td>
                          <td className="px-4 py-3.5 text-[#059669] font-medium whitespace-nowrap">{row.state}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {crmView === 'analytics' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white rounded-xl border border-slate-200/80 p-6">
                  <div className="md:col-span-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#111518]">
                      <BarChart3 className="w-4 h-4 text-[#059669]" />
                      <span>{lang === 'en' ? 'Activity & Approval Overview' : 'ملخص الأنشطة والاعتمادات'}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {lang === 'en'
                        ? 'Visual layout preview showing how teams review task distribution, escalation volumes, and supervisor turnaround once connected to real workspace records.'
                        : 'معاينة بصرية توضح كيف تراجع الفرق توزيع المهام والتصعيدات وسرعة الاعتماد عند الاتصال ببيانات مساحة العمل الفعلية.'}
                    </p>
                    <button
                      type="button"
                      onClick={onBookDemo}
                      className="text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Request a guided CRM walkthrough' : 'اطلب جولة تعريفية في CRM'}
                    </button>
                  </div>

                  <div className="md:col-span-7 flex items-end gap-3 h-40 pt-4 px-2 border-b border-slate-200">
                    {[
                      { h: '48%', label: lang === 'en' ? 'Support' : 'الدعم' },
                      { h: '76%', label: lang === 'en' ? 'Sales' : 'المبيعات' },
                      { h: '58%', label: lang === 'en' ? 'Marketing' : 'التسويق' },
                      { h: '36%', label: lang === 'en' ? 'Finance' : 'المالية' },
                      { h: '64%', label: lang === 'en' ? 'Ops' : 'العمليات' },
                    ].map((bar) => (
                      <div key={bar.label} className="flex-1 flex flex-col items-center justify-end gap-2 h-full">
                        <div
                          className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-[#059669] to-[#D4AF37] opacity-85"
                          style={{ height: bar.h }}
                        />
                        <span className="text-[11px] text-slate-500 whitespace-nowrap">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
