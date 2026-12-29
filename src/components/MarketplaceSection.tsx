import { CSSProperties, MouseEvent, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Layers } from 'lucide-react';
import {
  EMPLOYEE_LIVE_FEEDS,
  EmployeeId,
  EMPLOYEES,
  Lang,
} from '../data/content';
import { AvatarImage } from './IconsAndLogo';

interface MarketplaceSectionProps {
  lang: Lang;
  onExplore: (id: EmployeeId) => void;
  onDeploy: (id: EmployeeId) => void;
}

type FilterKey = 'all' | 'customer' | 'revenue' | 'backoffice';

export function MarketplaceSection({ lang, onExplore, onDeploy }: MarketplaceSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [feedTick, setFeedTick] = useState(0);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFeedTick((prev) => (prev + 1) % 3);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = `${Math.round(e.clientX - rect.left)}px`;
    const y = `${Math.round(e.clientY - rect.top)}px`;
    e.currentTarget.style.setProperty('--spot-x', x);
    e.currentTarget.style.setProperty('--spot-y', y);
  };

  const filtered =
    filter === 'all'
      ? EMPLOYEES
      : EMPLOYEES.filter((emp) => emp.departmentKey === filter);

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: lang === 'en' ? 'All Roles (6)' : 'جميع الأدوار (6)' },
    { key: 'customer', label: lang === 'en' ? 'Customer & Ops' : 'العملاء والعمليات' },
    { key: 'revenue', label: lang === 'en' ? 'Sales & Marketing' : 'المبيعات والتسويق' },
    { key: 'backoffice', label: lang === 'en' ? 'Finance & HR' : 'المالية والموارد البشرية' },
  ];

  const copy = {
    kicker: lang === 'en' ? 'Digital Workforce Marketplace' : 'سوق القوى العاملة الرقمية',
    headline:
      lang === 'en'
        ? 'Meet Your New Digital Employees.'
        : 'تعرّف على موظفيك الرقميين الجدد.',
    description:
      lang === 'en'
        ? 'Choose specialized AI employees presented with world-class role clarity—each engineered around clear responsibilities, tool boundaries, and human oversight.'
        : 'اختر موظفين رقميين متخصصين مصممين بمعايير عالمية واضحة، لكل منهم مسؤوليات محددة وحدود صلاحيات دقيقة وإشراف بشري كامل.',
    responsibilitiesLabel: lang === 'en' ? 'Core responsibilities' : 'المسؤوليات الرئيسية',
    explore: lang === 'en' ? 'Explore Role' : 'استكشف الدور',
    deploy: lang === 'en' ? 'Deploy Now' : 'تفعيل الموظف',
    previewLabel: lang === 'en' ? 'Example activity' : 'نشاط توضيحي',
    note:
      lang === 'en'
        ? 'Ready-to-configure role templates · External messaging channels labeled as planned until connected.'
        : 'قوالب أدوار جاهزة للتهيئة · قنوات المراسلة الخارجية موضحة كمخططة حتى يتم ربطها فعلياً.',
  };

  return (
    <section
      id="marketplace"
      className="bg-white py-20 lg:py-28 border-b border-slate-200/80 reveal-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#6D28D9]">{copy.kicker}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#071426] tracking-tight leading-tight">
              {copy.headline}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl shrink-0">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#071426] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#071426]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* World-Class Editorial Employee Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((emp, idx) => {
            const liveLine = EMPLOYEE_LIVE_FEEDS[emp.id][lang][(feedTick + idx) % 3];
            const spotStyle = {
              '--spot-color': `${emp.accent}1A`,
            } as CSSProperties;

            return (
              <article
                key={emp.id}
                onMouseMove={handleMouseMove}
                style={spotStyle}
                className="spotlight-surface group bg-white rounded-3xl border border-slate-200/90 hover:border-[#1D5EFF]/45 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(7,20,38,0.12)] flex flex-col justify-between overflow-hidden"
              >
                <div className="relative z-[2]">
                  {/* Full-Bleed Editorial Portrait Showcase Header */}
                  <div className="relative h-60 w-full overflow-hidden bg-[#071426]">
                    <AvatarImage
                      src={emp.avatar}
                      alt={`${emp.name[lang]} — ${emp.roleTitle[lang]}`}
                      accent={emp.accent}
                      className="w-full h-full object-cover object-top rounded-none transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Measured contrast scrim */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#071426]/95 via-[#071426]/32 to-transparent"
                      aria-hidden="true"
                    />
                    {/* Subtle shine sweep on hover */}
                    <div
                      className="pointer-events-none absolute inset-y-0 -start-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:animate-shimmer"
                      aria-hidden="true"
                    />

                    {/* Top Quiet Metadata */}
                    <div className="absolute top-4 inset-x-5 flex items-center justify-between text-[11px] font-medium text-white/90">
                      <span>{emp.department[lang]}</span>
                      <span className="font-mono text-white/75 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Identity Overlay at Bottom of Portrait */}
                    <div className="absolute bottom-4 inset-x-5">
                      <p className="text-xs font-medium text-[#7DD3FC]">
                        {emp.specialization[lang]}
                      </p>
                      <h3 className="mt-0.5 text-xl font-bold text-white tracking-tight">
                        {emp.name[lang]}
                      </h3>
                      <p className="text-sm font-medium text-slate-200">
                        {emp.roleTitle[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Live Activity Preview Ribbon */}
                  <div className="px-6 py-3 bg-[#F4F7FC] border-b border-slate-200/70 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 font-medium shrink-0">
                      {copy.previewLabel}
                    </span>
                    <span
                      key={`${emp.id}-${feedTick}`}
                      className="font-medium text-[#071426] truncate animate-panel-in"
                    >
                      {liveLine}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-5">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {emp.shortDescription[lang]}
                    </p>

                    <div>
                      <div className="text-xs font-semibold text-slate-900 mb-2.5 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#1D5EFF]" />
                        <span>{copy.responsibilitiesLabel}</span>
                      </div>
                      <ul className="space-y-2">
                        {emp.responsibilities[lang].map((item, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed"
                          >
                            <Check
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{ color: emp.accent }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                      {emp.channelsLabel[lang].join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="relative z-[2] px-6 pb-6 pt-1 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onExplore(emp.id)}
                    className="py-2.5 px-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-[#071426] hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copy.explore}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeploy(emp.id)}
                    className="py-2.5 px-3 rounded-xl bg-[#071426] hover:bg-[#1D5EFF] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm"
                  >
                    <span>{copy.deploy}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-slate-500 text-center">{copy.note}</p>
      </div>
    </section>
  );
}
