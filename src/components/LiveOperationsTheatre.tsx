import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { EMPLOYEES, Lang, SCENE_ASSETS } from '../data/content';
import { AvatarImage } from './IconsAndLogo';

type SceneId = 'support' | 'sales' | 'finance' | 'relay';

interface LiveOperationsTheatreProps {
  lang: Lang;
  onDeployRole: (roleId: string) => void;
}

export function LiveOperationsTheatre({ lang, onDeployRole }: LiveOperationsTheatreProps) {
  const [scene, setScene] = useState<SceneId>('support');
  const [phase, setPhase] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [approvedScenes, setApprovedScenes] = useState<Record<string, boolean>>({});
  const [imgFailed, setImgFailed] = useState(false);

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const scenes: {
    id: SceneId;
    employeeId: 'support' | 'sales' | 'accounting' | 'operations';
    title: string;
    subtitle: string;
    accent: string;
  }[] = [
    {
      id: 'support',
      employeeId: 'support',
      title: lang === 'en' ? 'Customer Resolution' : 'مشهد خدمة العملاء',
      subtitle:
        lang === 'en'
          ? 'Message → Policy Check → Approval'
          : 'رسالة عميل ← تحقق ← اعتماد',
      accent: '#059669',
    },
    {
      id: 'sales',
      employeeId: 'sales',
      title: lang === 'en' ? 'Pipeline Momentum' : 'مشهد المبيعات والفرص',
      subtitle:
        lang === 'en'
          ? 'Lead → Brief → Stage Advance'
          : 'استفسار ← تأهيل ← ترقية الفرصة',
      accent: '#D4AF37',
    },
    {
      id: 'finance',
      employeeId: 'accounting',
      title: lang === 'en' ? 'Finance Guardrail' : 'مشهد الرقابة المالية',
      subtitle:
        lang === 'en'
          ? 'Invoice vs PO → Hold Variance'
          : 'مطابقة الفاتورة ← حجز الفرق',
      accent: '#B8901F',
    },
    {
      id: 'relay',
      employeeId: 'operations',
      title: lang === 'en' ? 'Department Relay' : 'مشهد تنسيق الإدارات',
      subtitle:
        lang === 'en'
          ? 'Procurement → Legal → Finance'
          : 'المشتريات ← القانونية ← المالية',
      accent: '#0EA5E9',
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [autoPlay, scene]);

  const selectScene = (id: SceneId) => {
    setScene(id);
    setPhase(0);
    setAutoPlay(true);
  };

  const activeMeta = scenes.find((s) => s.id === scene)!;
  const activeEmployee = EMPLOYEES.find((e) => e.id === activeMeta.employeeId)!;
  const isApproved = Boolean(approvedScenes[scene]);

  const handleApprove = () => {
    setApprovedScenes((prev) => ({ ...prev, [scene]: true }));
    setPhase(3);
  };

  return (
    <section className="relative bg-[#0B0D0F] text-white py-20 lg:py-28 border-b border-white/10 overflow-hidden">
      {/* Subtle architectural background photo with deep scrim */}
      {!imgFailed && (
        <img
          src={SCENE_ASSETS.workforceOffice}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-[0.09] pointer-events-none select-none"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0B0D0F] via-[#111518]/85 to-[#0B0D0F] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-12 start-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#059669]/15 blur-[110px] pointer-events-none animate-aura-drift"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E5C158]">
              {lang === 'en' ? 'Live Workforce Scenes' : 'مشاهد حية لأداء الموظفين الرقميين'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight text-white">
              {lang === 'en'
                ? 'Watch Digital Employees Move Work Forward in Real Time.'
                : 'شاهد موظفيك الرقميين يديرون العمل أمام عينيك.'}
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              {lang === 'en'
                ? 'Switch between four animated operational scenes and test the human approval button inside each simulation.'
                : 'انتقل بين أربعة مشاهد تشغيلية حية، وجرّب بنفسك زر الاعتماد البشري داخل كل مشهد محاكاة.'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/16 border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>
                {autoPlay
                  ? lang === 'en'
                    ? 'Pause Scene'
                    : 'إيقاف مؤقت'
                  : lang === 'en'
                    ? 'Resume Scene'
                    : 'استئناف المشهد'}
              </span>
            </button>
          </div>
        </div>

        {/* Scene Switcher Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {scenes.map((item) => {
            const emp = EMPLOYEES.find((e) => e.id === item.employeeId)!;
            const active = item.id === scene;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectScene(item.id)}
                className={`relative text-start rounded-2xl p-4 border transition-all duration-200 cursor-pointer overflow-hidden ${
                  active
                    ? 'bg-white/[0.11] border-[#D4AF37]/70 shadow-[0_14px_34px_rgba(6,182,212,0.16)]'
                    : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.075] hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <AvatarImage
                    src={emp.avatar}
                    alt={emp.name[lang]}
                    accent={item.accent}
                    className="w-11 h-11 rounded-xl border border-white/15"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">{item.title}</div>
                    <div className="text-[11px] text-slate-300 truncate mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                {active && (
                  <div
                    className="absolute bottom-0 inset-x-0 h-[2px] bg-white/15 overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      key={`${scene}-${phase}-${autoPlay}`}
                      className={`h-full bg-[#D4AF37] ${autoPlay ? 'animate-progress-fill' : 'w-full'}`}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Main Cinema Stage */}
        <div
          key={scene}
          className="mt-6 glass-deck rounded-3xl border border-white/15 overflow-hidden animate-card-enter"
        >
          {/* Stage Top Bar */}
          <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-white/[0.025]">
            <div className="flex items-center gap-3">
              <AvatarImage
                src={activeEmployee.avatar}
                alt={activeEmployee.name[lang]}
                accent={activeMeta.accent}
                className="w-10 h-10 rounded-lg border border-white/15"
              />
              <div>
                <div className="text-sm font-bold text-white">
                  {activeEmployee.name[lang]} — {activeEmployee.roleTitle[lang]}
                </div>
                <div className="text-[11px] text-slate-400">
                  {lang === 'en'
                    ? 'Interactive simulation · Step ' + (phase + 1) + ' of 4'
                    : 'مشهد محاكاة تفاعلي · الخطوة ' + (phase + 1) + ' من 4'}
                </div>
              </div>
            </div>

            <div className="text-xs font-medium text-[#E5C158]">
              {isApproved
                ? lang === 'en'
                  ? 'Supervisor Approved'
                  : 'تم اعتماد المشرف'
                : lang === 'en'
                  ? 'Illustrative Live Simulation'
                  : 'محاكاة حية توضيحية'}
            </div>
          </div>

          {/* Dynamic Scene Canvas */}
          <div className="p-6 sm:p-8 lg:p-10 min-h-[340px] relative flex flex-col justify-between gap-8">
            {/* Scanning decorative light beam */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#D4AF37]/8 to-transparent animate-scan-beam"
              aria-hidden="true"
            />

            {/* SCENE 1: CUSTOMER RESOLUTION */}
            {scene === 'support' && (
              <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {/* Incoming Card */}
                <div
                  className={`rounded-2xl p-5 border transition-all duration-500 ${
                    phase >= 0
                      ? 'bg-white/[0.06] border-white/20 opacity-100 translate-y-0'
                      : 'opacity-40 translate-y-2'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#E5C158]">
                    {lang === 'en' ? '01 · Incoming Inquiry' : '01 · رسالة عميل واردة'}
                  </div>
                  <p className="mt-3 text-sm text-white leading-relaxed">
                    {lang === 'en'
                      ? '“Unit delivered under invoice #INV-8812 stopped powering on. Can we request a warranty replacement?”'
                      : '«الجهاز المُسلّم ضمن الفاتورة INV-8812 توقف عن العمل. هل يمكننا طلب استبدال ضمن الضمان؟»'}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400">
                    {lang === 'en' ? 'Source: Sample Support Thread' : 'المصدر: محادثة دعم نموذجية'}
                  </div>
                </div>

                {/* AI Policy Check */}
                <div
                  className={`rounded-2xl p-5 border transition-all duration-500 ${
                    phase >= 1
                      ? 'bg-[#059669]/15 border-[#059669]/60 opacity-100 translate-y-0'
                      : 'bg-white/[0.025] border-white/10 opacity-45'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-white">
                    <span>
                      {lang === 'en' ? '02 · Policy Verification' : '02 · التحقق من السياسة'}
                    </span>
                    <FileSearch className="w-4 h-4 text-[#E5C158]" />
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs text-slate-200">
                    <div className="flex items-center justify-between">
                      <span>{lang === 'en' ? 'Invoice match' : 'مطابقة الفاتورة'}</span>
                      <span className="text-[#E5C158] font-mono">INV-8812</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{lang === 'en' ? 'Warranty window' : 'صلاحية الضمان'}</span>
                      <span className="text-white font-semibold">
                        {lang === 'en' ? '29 days left' : 'متبقي 29 يوماً'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-2">
                      <div
                        className="h-full bg-[#D4AF37] transition-all duration-700"
                        style={{ width: phase >= 1 ? '100%' : '25%' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Approval & Dispatch */}
                <div
                  className={`rounded-2xl p-5 border transition-all duration-500 flex flex-col justify-between gap-4 ${
                    isApproved
                      ? 'bg-emerald-500/15 border-emerald-400/50'
                      : phase >= 2
                        ? 'bg-white/[0.08] border-[#D4AF37]/60'
                        : 'bg-white/[0.025] border-white/10 opacity-45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-white">
                      <span>
                        {lang === 'en' ? '03 · Supervisor Gate' : '03 · بوابة اعتماد المشرف'}
                      </span>
                      <UserCheck className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2.5 text-xs text-slate-200 leading-relaxed">
                      {isApproved
                        ? lang === 'en'
                          ? 'Replacement dispatch & bilingual customer reply approved and logged.'
                          : 'تم اعتماد شحن البديل وإرسال الرد بالعربية والإنجليزية وتوثيق السجل.'
                        : lang === 'en'
                          ? 'Reply drafted in Arabic & English. Replacement dispatch pauses until approved.'
                          : 'تم تجهيز مسودة الرد بالعربية والإنجليزية. يتوقف الشحن بانتظار اعتمادك.'}
                    </p>
                  </div>

                  {!isApproved ? (
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="w-full py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {lang === 'en' ? 'Approve Dispatch & Reply' : 'اعتماد الشحن والرد الآن'}
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{lang === 'en' ? 'Completed in Simulation' : 'اكتمل التنفيذ في المحاكاة'}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SCENE 2: PIPELINE MOMENTUM */}
            {scene === 'sales' && (
              <div className="relative space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      stage: lang === 'en' ? 'Inbound Lead' : 'عميل محتمل وارد',
                      activeAt: 0,
                      detail: lang === 'en' ? 'Regional Logistics Group' : 'مجموعة لوجستية إقليمية',
                    },
                    {
                      stage: lang === 'en' ? 'Qualification & Brief' : 'التأهيل والملخص',
                      activeAt: 1,
                      detail: lang === 'en' ? '3 roles requested · Q2 target' : '3 أدوار مطلوبة · الربع الثاني',
                    },
                    {
                      stage: lang === 'en' ? 'Account Executive Review' : 'مراجعة مسؤول الحساب',
                      activeAt: 2,
                      detail: lang === 'en' ? 'Discovery agenda ready' : 'جدول الاستكشاف جاهز',
                    },
                  ].map((col, idx) => {
                    const active = phase >= col.activeAt || isApproved;
                    const current = (phase === idx && !isApproved) || (idx === 2 && isApproved);
                    return (
                      <div
                        key={col.stage}
                        className={`rounded-2xl p-5 border transition-all duration-500 ${
                          current
                            ? 'bg-[#D4AF37]/15 border-[#D4AF37]/70 scale-[1.01]'
                            : active
                              ? 'bg-white/[0.06] border-white/20'
                              : 'bg-white/[0.02] border-white/10 opacity-45'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span>{col.stage}</span>
                          <span className="font-mono text-[#E5C158]">0{idx + 1}</span>
                        </div>
                        <div className="mt-3 text-base font-bold text-white">{col.detail}</div>
                        <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-[#D4AF37] transition-all duration-700"
                            style={{ width: active ? '100%' : '10%' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <Sparkles className="w-4 h-4 text-[#E5C158] shrink-0" />
                    <span>
                      {isApproved
                        ? lang === 'en'
                          ? 'Follow-up sequence released for account executive review.'
                          : 'تم إطلاق مسودة المتابعة واعتماد ملخص الفرصة.'
                        : lang === 'en'
                          ? 'Pricing & discount commitments remain locked until sales manager review.'
                          : 'تبقى عروض الأسعار والخصومات مقفلة حتى مراجعة مدير المبيعات.'}
                    </span>
                  </div>
                  {!isApproved && (
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#B8901F] text-[#0B0D0F] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'en' ? 'Approve Discovery Brief' : 'اعتماد ملخص الفرصة'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* SCENE 3: FINANCE GUARDRAIL */}
            {scene === 'finance' && (
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 rounded-2xl bg-white/[0.05] border border-white/15 p-5 sm:p-6">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-semibold">
                    <span className="text-white">
                      {lang === 'en' ? 'Side-by-Side Document Check' : 'مقارنة المستندات جنباً إلى جنب'}
                    </span>
                    <span className="font-mono text-[#E5C158]">INV-2041 vs PO-882</span>
                  </div>

                  <div className="mt-4 space-y-3 text-xs sm:text-sm">
                    <div className="grid grid-cols-3 text-slate-400 text-xs pb-1">
                      <span>{lang === 'en' ? 'Line Item' : 'البند'}</span>
                      <span className="text-center">{lang === 'en' ? 'PO Approved' : 'أمر الشراء'}</span>
                      <span className="text-end">{lang === 'en' ? 'Invoice Billed' : 'الفاتورة'}</span>
                    </div>

                    <div className="grid grid-cols-3 items-center py-2.5 px-3 rounded-xl bg-white/[0.04]">
                      <span className="text-slate-200">{lang === 'en' ? 'Item 01' : 'البند 01'}</span>
                      <span className="text-center font-mono text-white">08</span>
                      <span className="text-end font-mono text-emerald-300">08 ✓</span>
                    </div>

                    <div
                      className={`grid grid-cols-3 items-center py-2.5 px-3 rounded-xl border transition-all duration-500 ${
                        phase >= 1
                          ? 'bg-amber-500/15 border-amber-400/50'
                          : 'bg-white/[0.04] border-transparent'
                      }`}
                    >
                      <span className="text-white font-semibold">{lang === 'en' ? 'Item 02' : 'البند 02'}</span>
                      <span className="text-center font-mono text-white">10</span>
                      <span className="text-end font-mono text-amber-300 font-bold">12 (+2)</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#B8901F]/15 border border-[#D4AF37]/40 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <ShieldAlert className="w-5 h-5 text-amber-300" />
                      <span>
                        {lang === 'en' ? 'Automatic Control Hold' : 'تعليق رقابي تلقائي'}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isApproved
                        ? lang === 'en'
                          ? 'Hold confirmed. Clarification draft queued for Accounts Payable lead.'
                          : 'تم تأكيد الإيقاف الرقابي وتجهيز مسودة الاستيضاح لرئيس الحسابات.'
                        : lang === 'en'
                          ? 'Variance detected (+2 units). Payout progression blocked until finance controller review.'
                          : 'تم رصد فرق (+2 وحدة). أوقفت المنصة مسار الصرف لحين مراجعة المراقب المالي.'}
                    </p>
                  </div>

                  {!isApproved ? (
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="w-full py-2.5 rounded-xl bg-[#C59E2B] hover:bg-[#B8901F] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {lang === 'en' ? 'Confirm Hold & Queue Inquiry' : 'تأكيد التعليق وتجهيز الاستيضاح'}
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{lang === 'en' ? 'Protected & Audited' : 'محمي وموثق في السجل'}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SCENE 4: CROSS-DEPARTMENT RELAY */}
            {scene === 'relay' && (
              <div className="relative space-y-6">
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    {
                      dept: lang === 'en' ? 'Procurement' : 'المشتريات',
                      state: lang === 'en' ? 'Documents verified' : 'تم التحقق من المستندات',
                      done: true,
                    },
                    {
                      dept: lang === 'en' ? 'Legal Review' : 'الشؤون القانونية',
                      state:
                        phase >= 2 || isApproved
                          ? lang === 'en'
                            ? 'Terms cleared'
                            : 'تم اعتماد البنود'
                          : lang === 'en'
                            ? 'Review active'
                            : 'المراجعة جارية',
                      done: phase >= 2 || isApproved,
                    },
                    {
                      dept: lang === 'en' ? 'Finance Activation' : 'التفعيل المالي',
                      state: isApproved
                        ? lang === 'en'
                          ? 'Vendor activated'
                          : 'تم تفعيل المورد'
                        : lang === 'en'
                          ? 'Awaiting final approval'
                          : 'بانتظار الاعتماد النهائي',
                      done: isApproved,
                    },
                  ].map((node, i) => (
                    <div
                      key={node.dept}
                      className={`rounded-2xl p-5 border transition-all duration-500 ${
                        node.done
                          ? 'bg-[#059669]/15 border-[#D4AF37]/60'
                          : phase === i
                            ? 'bg-white/[0.08] border-white/30'
                            : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="text-xs font-mono text-[#E5C158]">0{i + 1}</div>
                      <div className="mt-2 text-lg font-bold text-white">{node.dept}</div>
                      <div className="mt-1.5 text-xs text-slate-300">{node.state}</div>
                    </div>
                  ))}
                </div>

                {/* Animated relay signal bar */}
                <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="absolute top-0 start-6 h-full w-24 rounded-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-relay-dot" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-300">
                    {lang === 'en'
                      ? 'Every handoff records timestamp, responsible owner, and reviewer decision.'
                      : 'كل انتقال بين الإدارات يوثق التوقيت واسم المسؤول وقرار الاعتماد.'}
                  </p>
                  {!isApproved && (
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer"
                    >
                      {lang === 'en' ? 'Sign Off Final Step' : 'اعتماد الخطوة النهائية'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Bottom Action Bar */}
            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                {lang === 'en'
                  ? 'Sample scenario preview — connect your own systems during deployment.'
                  : 'معاينة مشهد نموذجي — تُربط أنظمتك الفعلية عند التهيئة والإطلاق.'}
              </div>
              <button
                type="button"
                onClick={() => onDeployRole(activeEmployee.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#E5C158] hover:text-white transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? `Deploy ${activeEmployee.roleTitle.en}`
                    : `تفعيل ${activeEmployee.roleTitle.ar}`}
                </span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
