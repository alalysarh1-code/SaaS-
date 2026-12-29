import { ArrowUpRight, Bot } from 'lucide-react';
import { EMPLOYEES, Lang } from '../data/content';
import { EnjazLogoMark } from './IconsAndLogo';

interface StickyPlatformStackProps {
  lang: Lang;
  onStartFree: () => void;
  onExploreMarketplace: () => void;
  onOpenCrm: () => void;
}

function OrbitRingEmblem() {
  const dots = [
    '#10B981', '#34D399', '#F3DE9B', '#E5C158', '#2DD4BF', '#059669',
    '#D4AF37', '#6EE7B7', '#FDE68A', '#14B8A6', '#B8860B', '#A7F3D0',
  ];
  return (
    <svg viewBox="0 0 56 56" className="w-7 h-7 sm:w-11 sm:h-11 lg:w-12 lg:h-12 shrink-0" aria-hidden="true">
      {dots.map((color, idx) => {
        const angle = (idx * 360) / dots.length - 90;
        const rad = (angle * Math.PI) / 180;
        const cx = 28 + Math.cos(rad) * 19;
        const cy = 28 + Math.sin(rad) * 19;
        const r = idx % 3 === 0 ? 4.2 : 3.2;
        return <circle key={idx} cx={cx} cy={cy} r={r} fill={color} />;
      })}
    </svg>
  );
}

function EnjazWaveStarEmblem() {
  return (
    <svg viewBox="0 0 64 64" className="w-7 h-7 sm:w-11 sm:h-11 lg:w-12 lg:h-12 shrink-0 drop-shadow-[0_4px_12px_rgba(16,185,129,0.45)]" aria-hidden="true">
      <defs>
        <linearGradient id="enjazStarMint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path
        d="M32 4C34.2 19.6 44.4 29.8 60 32C44.4 34.2 34.2 44.4 32 60C29.8 44.4 19.6 34.2 4 32C19.6 29.8 29.8 19.6 32 4Z"
        fill="url(#enjazStarMint)"
        fillOpacity="0.92"
      />
      <path
        d="M32 13C33.5 23.2 40.8 30.5 51 32C40.8 33.5 33.5 40.8 32 51C30.5 40.8 23.2 33.5 13 32C23.2 30.5 30.5 23.2 32 13Z"
        fill="none"
        stroke="#ECFDF5"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M32 21C32.9 26.8 37.2 31.1 43 32C37.2 32.9 32.9 37.2 32 43C31.1 37.2 26.8 32.9 21 32C26.8 31.1 31.1 26.8 32 21Z"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function StickyPlatformStack({
  lang,
  onStartFree,
  onExploreMarketplace,
  onOpenCrm,
}: StickyPlatformStackProps) {
  const isEn = lang === 'en';

  return (
    <section
      id="platform"
      className="bg-[#F1F5F3] pt-10 pb-20 lg:pt-16 lg:pb-28 overflow-x-clip"
    >
      <div className="max-w-[1060px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 lg:mb-14">
          <p className="text-xs sm:text-sm font-semibold text-[#059669] mb-2">
            {isEn ? 'ENJAZ FORCE Core Services' : 'الخدمات الأساسية لمنصة ENJAZ FORCE'}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#14191D] tracking-[-0.025em] leading-[1.16]">
            {isEn
              ? 'Four core systems powering your digital enterprise'
              : 'أربع ركائز متكاملة لإدارة أعمالك بالذكاء الاصطناعي'}
          </h2>
          <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#2C383F] leading-relaxed">
            {isEn
              ? 'From customer relationships and specialized digital employees to autonomous AI agents and cross-system automation — all working together under your control.'
              : 'من إدارة العملاء وسوق الموظفين الرقميين إلى منصة الوكلاء الذكيين والأتمتة والتكاملات — منظومة واحدة تعمل تحت إشرافك الكامل.'}
          </p>
        </div>

        {/* Compact Overlapping Sticky Horizontal Deck — Exact Reference Proportions */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-7 pb-4">
          {/* ================================================================= */}
          {/* CARD 1 — ENJAZ CRM (نظام إدارة علاقات العملاء والأعمال)           */}
          {/* ================================================================= */}
          <article className="sticky top-[70px] sm:top-[84px] z-[1] stack-card-1 rounded-[18px] sm:rounded-[26px] lg:rounded-[30px] p-3.5 sm:p-6 lg:p-8 text-white shadow-[0_18px_42px_rgba(2,44,34,0.34),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden">
            <div
              className="pointer-events-none absolute -top-20 -end-16 w-60 h-60 rounded-full bg-[#34D399]/24 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -start-12 w-56 h-56 rounded-full bg-[#D4AF37]/14 blur-3xl"
              aria-hidden="true"
            />

            {/* Compact Header Row */}
            <div className="relative flex items-center justify-between gap-2 sm:gap-4">
              <div className="min-w-0">
                <div className="text-[8px] sm:text-[10.5px] font-mono font-bold tracking-wider text-[#A7F3D0]">
                  01 · ENJAZ CRM
                </div>
                <h3 className="text-[13px] sm:text-2xl lg:text-[31px] font-bold leading-[1.2] tracking-[-0.02em] truncate sm:whitespace-normal">
                  {isEn
                    ? 'Customer & business relationship management'
                    : 'نظام إدارة علاقات العملاء والأعمال'}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <div className="text-end leading-tight">
                  <div className="text-[8px] sm:text-[11px] font-extrabold text-white">ENJAZ CRM</div>
                  <div className="text-[7px] sm:text-[9.5px] text-[#D1FAE5]/85">
                    {isEn ? 'Unified System' : 'سجل العملاء'}
                  </div>
                </div>
                <EnjazLogoMark className="w-7 h-7 sm:w-11 sm:h-11 lg:w-12 lg:h-12 drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)] shrink-0" />
              </div>
            </div>

            {/* Compact Horizontal Side-by-Side Body (All Breakpoints) */}
            <div className="relative mt-2.5 sm:mt-5 lg:mt-6 grid grid-cols-12 items-center gap-2.5 sm:gap-6 lg:gap-9">
              <div className="col-span-5 flex flex-col items-start gap-2.5 sm:gap-4 lg:gap-5">
                <p className="text-[8.5px] sm:text-[13px] lg:text-[15px] text-[#E6F4EE]/95 leading-[1.45] sm:leading-[1.72] line-clamp-4 sm:line-clamp-none">
                  {isEn
                    ? 'Manage leads, accounts, sales pipelines, and business activities in one unified record — with digital teammates working natively inside.'
                    : 'أدر العملاء والحسابات ومسار المبيعات والأنشطة في سجل موحّد واحد — مع عمل الموظفين الرقميين مباشرةً داخل النظام.'}
                </p>

                <button
                  type="button"
                  onClick={onOpenCrm}
                  className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-2.5 lg:px-7 lg:py-3 rounded-full bg-white text-[#064E3B] text-[8.5px] sm:text-xs lg:text-sm font-extrabold hover:bg-[#ECFDF5] hover:-translate-y-0.5 transition-all cursor-pointer shadow-[0_10px_24px_rgba(0,0,0,0.24)] whitespace-nowrap"
                >
                  <span>{isEn ? 'Explore CRM' : 'استكشف CRM'}</span>
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              <div className="col-span-7 flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="relative w-full group">
                  <div className="relative rounded-[12px] sm:rounded-[18px] lg:rounded-[20px] overflow-hidden border border-white/25 bg-[#042f23] shadow-[0_16px_38px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <img
                      src="/src/assets/images/enjaz_crm_realistic_final_1798535808048.jpg"
                      alt={
                        isEn
                          ? 'Realistic ENJAZ CRM 3D dashboard featuring sales KPIs, customers and opportunities list, deal stages pipeline, sales analytics charts, and digital employees activity indicator'
                          : 'واجهة نظام ENJAZ CRM ثلاثية الأبعاد تعرض لوحة التحكم وإحصائيات المبيعات وقائمة العملاء والفرص البيعية ومراحل الصفقات ومؤشر نشاط الموظفين الرقميين'
                      }
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/2] object-cover object-center scale-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.11]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15 rounded-[12px] sm:rounded-[18px] lg:rounded-[20px]"
                    />
                  </div>
                </div>
                <div className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-medium text-[#D1FAE5]/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158]" />
                  <span>
                    {isEn
                      ? 'Sample CRM view · KPIs, pipeline & digital employee activity'
                      : 'نموذج عرض للنظام · إحصائيات المبيعات، الصفقات ونشاط الموظفين'}
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* ================================================================= */}
          {/* CARD 2 — ENJAZ DIGITAL EMPLOYEES (Reference Compact Emerald Dock) */}
          {/* ================================================================= */}
          <article className="sticky top-[80px] sm:top-[96px] z-[2] stack-card-2 rounded-[18px] sm:rounded-[26px] lg:rounded-[30px] p-3.5 sm:p-6 lg:p-8 text-white border border-[#34D399]/25 shadow-[0_20px_48px_rgba(2,36,28,0.44),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden">
            <div
              className="pointer-events-none absolute -top-20 -start-14 w-64 h-64 rounded-full bg-[#34D399]/26 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 end-10 w-60 h-60 rounded-full bg-[#10B981]/20 blur-3xl"
              aria-hidden="true"
            />

            {/* Compact Header Row */}
            <div className="relative flex items-center justify-between gap-2 sm:gap-4">
              <div className="min-w-0">
                <div className="text-[8px] sm:text-[10.5px] font-mono font-bold tracking-wider text-[#A7F3D0]">
                  02 · ENJAZ DIGITAL EMPLOYEES
                </div>
                <h3 className="text-[13px] sm:text-2xl lg:text-[31px] font-bold leading-[1.2] tracking-[-0.02em] text-white truncate sm:whitespace-normal">
                  {isEn
                    ? 'The digital employees marketplace'
                    : 'سوق الموظفين الرقميين'}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <div className="text-end leading-tight">
                  <div className="text-[8px] sm:text-[11px] font-extrabold text-white">ENJAZ</div>
                  <div className="text-[7px] sm:text-[9.5px] text-[#D1FAE5]/85">
                    {isEn ? 'Live Roster' : 'واجهة مباشرة'}
                  </div>
                </div>
                <EnjazWaveStarEmblem />
              </div>
            </div>

            {/* Compact Horizontal Side-by-Side Body (All Breakpoints) */}
            <div className="relative mt-2.5 sm:mt-5 lg:mt-6 grid grid-cols-12 items-center gap-2.5 sm:gap-6 lg:gap-9">
              <div className="col-span-5 flex flex-col items-start gap-2.5 sm:gap-4 lg:gap-5">
                <p className="text-[8.5px] sm:text-[13px] lg:text-[15px] text-[#E6F7F0]/95 leading-[1.45] sm:leading-[1.72] line-clamp-4 sm:line-clamp-none">
                  {isEn
                    ? 'Hire specialized digital employees across support, sales, marketing, accounting, HR, and operations — tailored to your rules.'
                    : 'وظّف موظفين رقميين متخصصين في الدعم والمبيعات والتسويق والمحاسبة والموارد البشرية والعمليات وفق سياساتك.'}
                </p>

                <button
                  type="button"
                  onClick={onExploreMarketplace}
                  className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-2.5 lg:px-7 lg:py-3 rounded-full bg-white text-[#043927] text-[8.5px] sm:text-xs lg:text-sm font-extrabold hover:bg-[#ECFDF5] hover:-translate-y-0.5 transition-all cursor-pointer shadow-[0_10px_24px_rgba(0,0,0,0.26)] whitespace-nowrap"
                >
                  <span>{isEn ? 'Browse Team' : 'تصفح الموظفين'}</span>
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              {/* Right End Column: Glowing Wordmark + Staggered Frosted Robot Tiles */}
              <div className="col-span-7 flex flex-col items-center justify-center gap-2 sm:gap-4 py-1">
                <div className="flex items-baseline justify-center gap-0.5 sm:gap-1.5 select-none">
                  <span
                    dir="ltr"
                    className="text-base sm:text-3xl lg:text-[42px] font-black tracking-[-0.04em] bg-gradient-to-r from-[#A7F3D0] via-[#6EE7B7] to-white bg-clip-text text-transparent drop-shadow-[0_3px_14px_rgba(52,211,153,0.45)]"
                  >
                    ENJAZ
                  </span>
                  <span
                    dir="ltr"
                    className="text-sm sm:text-2xl lg:text-[34px] font-bold tracking-[-0.03em] text-white"
                  >
                    force
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-x-1.5 sm:gap-x-2.5 gap-y-2 sm:gap-y-4 w-full pb-1">
                  {[
                    { id: 'support', shortAr: 'دعم', label: { en: 'Support', ar: 'دعم العملاء' }, offset: '-translate-y-0.5 sm:-translate-y-2' },
                    { id: 'sales', shortAr: 'مبيعات', label: { en: 'Sales', ar: 'المبيعات' }, offset: 'translate-y-1 sm:translate-y-2.5' },
                    { id: 'marketing', shortAr: 'تسويق', label: { en: 'Marketing', ar: 'التسويق' }, offset: '-translate-y-0.5 sm:-translate-y-2' },
                    { id: 'accounting', shortAr: 'محاسبة', label: { en: 'Accounting', ar: 'المحاسبة' }, offset: 'translate-y-0.5 sm:translate-y-2' },
                    { id: 'hr', shortAr: 'موارد', label: { en: 'HR Ops', ar: 'الموارد البشرية' }, offset: '-translate-y-0.5 sm:-translate-y-1.5' },
                    { id: 'operations', shortAr: 'عمليات', label: { en: 'Operations', ar: 'العمليات' }, offset: 'translate-y-1 sm:translate-y-2.5' },
                  ].map((item) => {
                    const emp = EMPLOYEES.find((e) => e.id === item.id)!;
                    return (
                      <button
                        key={emp.id}
                        type="button"
                        onClick={onExploreMarketplace}
                        className={`group flex flex-col items-center gap-0.5 sm:gap-1.5 transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer ${item.offset}`}
                      >
                        <div className="relative w-full aspect-square rounded-[10px] sm:rounded-[16px] lg:rounded-[18px] p-0.5 sm:p-1.5 bg-white/15 backdrop-blur-md border border-white/25 group-hover:border-[#A7F3D0]/75 group-hover:bg-white/22 shadow-[0_8px_18px_rgba(2,36,28,0.34),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all">
                          <div className="w-full h-full rounded-[7px] sm:rounded-[11px] lg:rounded-[12px] overflow-hidden bg-white/10">
                            <img
                              src={emp.avatar}
                              alt={emp.roleTitle[lang]}
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                            />
                          </div>
                        </div>
                        <div className="text-center w-full leading-none">
                          <div className="text-[7px] sm:text-[9.5px] lg:text-[10.5px] font-bold text-white truncate">
                            <span className="sm:hidden">{isEn ? item.label.en : item.shortAr}</span>
                            <span className="hidden sm:inline">{item.label[lang]}</span>
                          </div>
                          <div className="hidden sm:block text-[8px] lg:text-[9px] font-medium text-[#A7F3D0]/85 truncate mt-0.5">
                            {emp.name[lang]}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>

          {/* ================================================================= */}
          {/* CARD 3 — ENJAZ AI AGENTS (منصة الوكلاء الذكيين)                   */}
          {/* ================================================================= */}
          <article className="sticky top-[90px] sm:top-[108px] z-[3] stack-card-3 rounded-[18px] sm:rounded-[26px] lg:rounded-[30px] p-3.5 sm:p-6 lg:p-8 text-white shadow-[0_22px_50px_rgba(20,25,29,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden">
            <div
              className="pointer-events-none absolute -top-20 -end-16 w-60 h-60 rounded-full bg-[#E6DCC4]/14 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 start-10 w-56 h-56 rounded-full bg-[#059669]/18 blur-3xl"
              aria-hidden="true"
            />

            {/* Compact Header Row */}
            <div className="relative flex items-center justify-between gap-2 sm:gap-4">
              <div className="min-w-0">
                <div className="text-[8px] sm:text-[10.5px] font-mono font-bold tracking-wider text-[#E6D9B8]">
                  03 · ENJAZ AI AGENTS
                </div>
                <h3 className="text-[13px] sm:text-2xl lg:text-[31px] font-bold leading-[1.2] tracking-[-0.02em] truncate sm:whitespace-normal">
                  {isEn
                    ? 'Intelligent AI agents platform'
                    : 'منصة الوكلاء الذكيين'}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <div className="text-end leading-tight">
                  <div className="text-[8px] sm:text-[11px] font-extrabold text-white">AI Agents</div>
                  <div className="text-[7px] sm:text-[9.5px] text-[#E6D9B8]/85">
                    {isEn ? 'Multi-Agent' : 'تنسيق ذكي'}
                  </div>
                </div>
                <div className="w-7 h-7 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-xl sm:rounded-2xl bg-black/20 border border-[#E6D9B8]/35 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#E6D9B8]" />
                </div>
              </div>
            </div>

            {/* Compact Horizontal Side-by-Side Body (All Breakpoints) */}
            <div className="relative mt-2.5 sm:mt-5 lg:mt-6 grid grid-cols-12 items-center gap-2.5 sm:gap-6 lg:gap-9">
              <div className="col-span-5 flex flex-col items-start gap-2.5 sm:gap-4 lg:gap-5">
                <p className="text-[8.5px] sm:text-[13px] lg:text-[15px] text-[#ECEAE2]/95 leading-[1.45] sm:leading-[1.72] line-clamp-4 sm:line-clamp-none">
                  {isEn
                    ? 'Coordinate multiple AI agents that split goals, distribute tasks, execute under your rules, and verify results.'
                    : 'نسّق عدة وكلاء ذكيين لتقسيم الأهداف وتوزيع المهام بالتوازي وتنفيذها وفق سياساتك للوصول لنتائج موثّقة.'}
                </p>

                <button
                  type="button"
                  onClick={onStartFree}
                  className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-2.5 lg:px-7 lg:py-3 rounded-full bg-white text-[#2C302B] text-[8.5px] sm:text-xs lg:text-sm font-extrabold hover:bg-[#F3EFE6] hover:-translate-y-0.5 transition-all cursor-pointer shadow-[0_10px_24px_rgba(0,0,0,0.24)] whitespace-nowrap"
                >
                  <span>{isEn ? 'Explore Agents' : 'استكشف الوكلاء'}</span>
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              <div className="col-span-7 flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="relative w-full group">
                  <div className="relative rounded-[12px] sm:rounded-[18px] lg:rounded-[20px] overflow-hidden border border-[#E6D9B8]/25 bg-[#2A2D27] shadow-[0_16px_38px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.18)]">
                    <img
                      src="/src/assets/images/enjaz_ai_agents_realistic_ui_1798536753577.jpg"
                      alt={
                        isEn
                          ? 'Realistic ENJAZ AGENTS 3D dashboard showing active agents, task KPIs, Orchestrator distributing tasks to Research, Finance, and Legal agents, Activity Log, and Verified Result'
                          : 'واجهة منصة ENJAZ AGENTS الواقعية ثلاثية الأبعاد تعرض مؤشرات الوكلاء وتوزيع المهام من المنسق إلى وكلاء البحث والمالية والقانونية وسجل النشاط والنتيجة المعتمدة'
                      }
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/2] object-cover object-center scale-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.11]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15 rounded-[12px] sm:rounded-[18px] lg:rounded-[20px]"
                    />
                  </div>
                </div>
                <div className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-medium text-[#E6D9B8]/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  <span>
                    {isEn
                      ? 'Multi-agent orchestration · Tasks, execution & verified results'
                      : 'تنسيق متعدد الوكلاء · توزيع المهام، التنفيذ والنتائج الموثّقة'}
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* ================================================================= */}
          {/* CARD 4 — ENJAZ AUTOMATION & INTEGRATIONS (منصة الأتمتة والتكاملات) */}
          {/* ================================================================= */}
          <article className="sticky top-[100px] sm:top-[120px] z-[4] stack-card-4 rounded-[18px] sm:rounded-[26px] lg:rounded-[30px] p-3.5 sm:p-6 lg:p-8 text-white shadow-[0_24px_56px_rgba(8,61,57,0.46),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden">
            <div
              className="pointer-events-none absolute -bottom-20 -start-14 w-64 h-64 rounded-full bg-[#2DD4BF]/18 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-20 end-12 w-60 h-60 rounded-full bg-[#E5C158]/15 blur-3xl"
              aria-hidden="true"
            />

            {/* Compact Header Row */}
            <div className="relative flex items-center justify-between gap-2 sm:gap-4">
              <div className="min-w-0">
                <div className="text-[8px] sm:text-[10.5px] font-mono font-bold tracking-wider text-[#99F6E4]">
                  04 · ENJAZ AUTOMATION & INTEGRATIONS
                </div>
                <h3 className="text-[13px] sm:text-2xl lg:text-[31px] font-bold leading-[1.2] tracking-[-0.02em] truncate sm:whitespace-normal">
                  {isEn
                    ? 'Automation & integrations platform'
                    : 'منصة الأتمتة والتكاملات'}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <div className="text-end leading-tight">
                  <div className="text-[8px] sm:text-[11px] font-extrabold text-white">ENJAZ Flow</div>
                  <div className="text-[7px] sm:text-[9.5px] text-[#99F6E4]/85">
                    {isEn ? 'API & Rules' : 'الربط والأتمتة'}
                  </div>
                </div>
                <OrbitRingEmblem />
              </div>
            </div>

            {/* Compact Horizontal Side-by-Side Body (All Breakpoints) */}
            <div className="relative mt-2.5 sm:mt-5 lg:mt-6 grid grid-cols-12 items-center gap-2.5 sm:gap-6 lg:gap-9">
              <div className="col-span-5 flex flex-col items-start gap-2.5 sm:gap-4 lg:gap-5">
                <p className="text-[8.5px] sm:text-[13px] lg:text-[15px] text-[#E6F4F2]/95 leading-[1.45] sm:leading-[1.72] line-clamp-4 sm:line-clamp-none">
                  {isEn
                    ? 'Connect channels, AI models, apps, and internal APIs into reliable workflows with policy gates and audit trails.'
                    : 'اربط القنوات ونماذج الذكاء والتطبيقات والـ APIs ضمن مسارات أتمتة موثوقة بضوابط أمان وسجل تدقيق.'}
                </p>

                <button
                  type="button"
                  onClick={onStartFree}
                  className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-2.5 lg:px-7 lg:py-3 rounded-full bg-white text-[#083D39] text-[8.5px] sm:text-xs lg:text-sm font-extrabold hover:bg-[#F0FDFA] hover:-translate-y-0.5 transition-all cursor-pointer shadow-[0_10px_24px_rgba(0,0,0,0.26)] whitespace-nowrap"
                >
                  <span>{isEn ? 'Explore Flow' : 'استكشف الأتمتة'}</span>
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              <div className="col-span-7 flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="relative w-full group">
                  <div className="relative rounded-[12px] sm:rounded-[18px] lg:rounded-[20px] overflow-hidden border border-[#99F6E4]/25 bg-[#042926] shadow-[0_16px_38px_rgba(0,0,0,0.44),inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <img
                      src="/src/assets/images/enjaz_automation_realistic_ui_1798536752827.jpg"
                      alt={
                        isEn
                          ? 'Realistic ENJAZ FLOW 3D automation dashboard showing connected apps CRM, WhatsApp, and Email flowing through Trigger, API Sync, and Approval to Database, Slack, and Analytics with Execution Log'
                          : 'واجهة منصة الأتمتة والتكاملات الواقعية ثلاثية الأبعاد تعرض ربط التطبيقات وواجهات API وتدفق العمليات عبر المشغل والمزامنة والموافقة وسجل التنفيذ المباشر'
                      }
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/2] object-cover object-center scale-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.11]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15 rounded-[12px] sm:rounded-[18px] lg:rounded-[20px]"
                    />
                  </div>
                </div>
                <div className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-medium text-[#CCFBF1]/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158]" />
                  <span>
                    {isEn
                      ? 'Sample flow · Connected apps, APIs, approvals & audit logs'
                      : 'نموذج تدفق · ربط التطبيقات، واجهات API وسجل التدقيق'}
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
