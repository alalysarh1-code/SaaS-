import { MouseEvent, useEffect, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Layers,
  Pause,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { EMPLOYEE_AVATARS, EmployeeId, Lang } from '../data/content';

interface HeroSectionProps {
  lang: Lang;
  onStartFree: () => void;
  onWatchDemo: () => void;
  onExploreEmployee: (id: string) => void;
}

type SceneId = 'overview' | 'support' | 'sales' | 'accounting' | 'operations';

const VIDEO_MS = 10000;
const AUTO_ADVANCE_MS = 11000;

interface SceneConfig {
  id: SceneId;
  employeeId: EmployeeId;
  tabLabel: Record<Lang, string>;
  prompt: Record<Lang, string>;
  botGreeting: Record<Lang, string>;
  botReply: Record<Lang, string>;
  detailsLabel: Record<Lang, string>;
}

const SCENES: SceneConfig[] = [
  {
    id: 'overview',
    employeeId: 'support',
    tabLabel: { en: 'Overview', ar: 'شامل' },
    prompt: {
      en: 'Summarize today’s work & queue approvals',
      ar: 'لخّص مهام اليوم وجهّز الموافقات',
    },
    botGreeting: { en: 'Ready to help!', ar: 'أهلاً! أنا مساعدك' },
    botReply: {
      en: 'All 4 department queues verified & ready for your sign-off.',
      ar: 'تمت مراجعة الأقسام الأربعة وكل المسودات جاهزة لاعتمادك.',
    },
    detailsLabel: { en: 'Details', ar: 'التفاصيل' },
  },
  {
    id: 'support',
    employeeId: 'support',
    tabLabel: { en: 'Service', ar: 'خدمة' },
    prompt: {
      en: 'Check warranty INV-8812 & draft reply',
      ar: 'تحقق من ضمان INV-8812 وأعدّ الرد',
    },
    botGreeting: { en: 'Service Assistant', ar: 'مساعد الخدمة' },
    botReply: {
      en: 'Warranty active (29 days left). Bilingual draft queued for review.',
      ar: 'الضمان سارٍ (29 يوماً). مسودة الرد جاهزة لاعتماد المشرف.',
    },
    detailsLabel: { en: 'Ticket', ar: 'التذكرة' },
  },
  {
    id: 'sales',
    employeeId: 'sales',
    tabLabel: { en: 'Sales', ar: 'مبيعات' },
    prompt: {
      en: 'Qualify OPP-1194 & update pipeline',
      ar: 'أهّل OPP-1194 وحدّث مسار البيع',
    },
    botGreeting: { en: 'Sales Assistant', ar: 'مساعد المبيعات' },
    botReply: {
      en: 'Score 92%. Moved to Discovery & agenda prepared for your lead.',
      ar: 'التقييم 92%. نُقلت لمرحلة الاستكشاف وتم تجهيز جدول الاجتماع.',
    },
    detailsLabel: { en: 'Pipeline', ar: 'المسار' },
  },
  {
    id: 'accounting',
    employeeId: 'accounting',
    tabLabel: { en: 'Finance', ar: 'مالية' },
    prompt: {
      en: 'Match INV-2041 against PO-882',
      ar: 'طابق INV-2041 مع PO-882',
    },
    botGreeting: { en: 'Finance Assistant', ar: 'مساعد المالية' },
    botReply: {
      en: '+2 unit variance found on Line 02. Payout safely placed on hold.',
      ar: 'رُصد فرق (+2 وحدة) في البند 02. تم تعليق الصرف للمراجعة.',
    },
    detailsLabel: { en: 'Audit', ar: 'التدقيق' },
  },
  {
    id: 'operations',
    employeeId: 'operations',
    tabLabel: { en: 'Ops', ar: 'عمليات' },
    prompt: {
      en: 'Track WF-309 & notify Legal SLA',
      ar: 'تابع WF-309 ونبّه الشؤون القانونية',
    },
    botGreeting: { en: 'Ops Assistant', ar: 'مساعد العمليات' },
    botReply: {
      en: 'Procurement cleared. Legal reminder sent & audit log updated.',
      ar: 'اكتملت المشتريات. تم تنبيه القانونية وتحديث سجل التدقيق.',
    },
    detailsLabel: { en: 'Logs', ar: 'السجل' },
  },
];

/* Crisp compact animated SVG cursor arrow mimicking real screencast video */
function ScreencastCursor({ stage, isRtl }: { stage: number; isRtl: boolean }) {
  // Stage 0: glides over dashboard -> Stage 1: moves to input box -> Stage 2: clicks Send -> Stage 3: rests subtly
  const pos =
    stage === 0
      ? isRtl
        ? 'top-[32%] start-[36%]'
        : 'top-[32%] start-[36%]'
      : stage === 1
        ? 'top-[77%] start-[78%]'
        : stage === 2
          ? 'top-[83%] start-[91%] scale-90'
          : 'top-[54%] start-[26%]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden sm:block absolute z-30 transition-all duration-700 ease-out ${pos}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="#14191D"
        stroke="#FFFFFF"
        strokeWidth="2"
        className="drop-shadow-[0_3px_6px_rgba(0,0,0,0.28)]"
      >
        <path d="M5 3l14 9-6 1.5L10.5 20 5 3z" strokeLinejoin="round" />
      </svg>
      {stage === 2 && (
        <span className="absolute -top-1 -start-1 w-4 h-4 rounded-full bg-[#059669]/40 animate-ping" />
      )}
    </div>
  );
}

/* 1. OVERVIEW PANE — Executive 2×2 Department Command Matrix */
function OverviewPane({
  beat,
  lang,
  onDetailsClick,
}: {
  beat: number;
  lang: Lang;
  onDetailsClick: () => void;
}) {
  const isEn = lang === 'en';
  const done = beat >= 2;
  const depts = [
    {
      name: isEn ? 'Service' : 'الدعم',
      stat: done ? (isEn ? 'Reply Ready' : 'رد جاهز') : isEn ? 'Scanning' : 'قيد الفحص',
      pct: done ? 100 : 42,
      icon: Headphones,
    },
    {
      name: isEn ? 'Sales CRM' : 'المبيعات',
      stat: done ? '92% Fit' : isEn ? 'Scoring' : 'تأهيل',
      pct: done ? 92 : 35,
      icon: TrendingUp,
    },
    {
      name: isEn ? 'Finance' : 'المالية',
      stat: done ? (isEn ? '1 Held' : 'تعليق فرق') : isEn ? 'Matching' : 'مطابقة',
      pct: done ? 85 : 28,
      icon: Calculator,
      warn: done,
    },
    {
      name: isEn ? 'Operations' : 'العمليات',
      stat: done ? '4 / 4' : '1 / 4',
      pct: done ? 100 : 25,
      icon: Workflow,
    },
  ];

  return (
    <div className="relative h-full bg-[#F6FAF8] border-e border-[#E1EAE5] p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 overflow-hidden text-start">
      {beat === 2 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#059669] to-transparent shadow-[0_0_14px_rgba(5,150,105,0.65)] animate-scan-beam z-10"
        />
      )}

      {/* Top Unified Channels Header Strip */}
      <div className="rounded-xl bg-white border border-[#E2ECE7] px-2.5 py-2 flex items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse shrink-0" />
          <span className="text-[9px] sm:text-[10px] font-bold text-[#14191D] truncate">
            {isEn ? 'Company Command Center' : 'مركز متابعة أقسام الشركة'}
          </span>
        </div>
        <span className="px-1.5 py-0.5 rounded bg-[#E6F4EE] text-[#065F46] text-[8px] font-mono font-bold shrink-0">
          {done ? (isEn ? 'READY' : 'جاهز') : 'SYNC'}
        </span>
      </div>

      {/* 2×2 Department Live Cards */}
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        {depts.map((d) => {
          const Icon = d.icon;
          return (
            <div
              key={d.name}
              className={`rounded-xl bg-white border p-2 sm:p-2.5 flex flex-col justify-between shadow-2xs transition-all duration-500 ${
                d.warn ? 'border-[#E5C158] bg-[#FFFDF5]' : done ? 'border-[#B8DEC9]' : 'border-[#E2ECE7]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center shrink-0 ${
                      d.warn ? 'bg-[#FEF3C7] text-[#B45309]' : 'bg-[#ECF7F2] text-[#059669]'
                    }`}
                  >
                    <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bold text-[#14191D] truncate">
                    {d.name}
                  </span>
                </div>
                {done && !d.warn && <Check className="w-3 h-3 text-[#059669] stroke-[3] shrink-0" />}
                {d.warn && <AlertTriangle className="w-3 h-3 text-[#B45309] shrink-0" />}
              </div>

              <div className="space-y-1 pt-1">
                <div
                  className={`text-[9px] sm:text-[10px] font-bold truncate ${
                    d.warn ? 'text-[#92400E]' : 'text-[#065F46]'
                  }`}
                >
                  {d.stat}
                </div>
                <div className="h-1.5 rounded-full bg-[#EEF4F1] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      d.warn ? 'bg-[#D4AF37]' : 'bg-[#059669]'
                    }`}
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Approval Queue Banner */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <button
          type="button"
          onClick={onDetailsClick}
          className="px-2.5 sm:px-3 py-1 rounded-full bg-[#14191D] hover:bg-[#064E3B] text-white text-[9px] sm:text-[10px] font-bold shadow-sm cursor-pointer transition-colors shrink-0"
        >
          {isEn ? 'Details' : 'التفاصيل'}
        </button>

        <div
          className={`flex-1 rounded-lg px-2 py-1 text-[8px] sm:text-[9px] font-bold flex items-center justify-center gap-1 truncate transition-colors ${
            beat >= 3
              ? 'bg-[#059669] text-white'
              : 'bg-white border border-[#DCE6E1] text-[#475569]'
          }`}
        >
          <ShieldCheck className="w-3 h-3 shrink-0" />
          <span className="truncate">
            {beat >= 3
              ? isEn ? 'All queues ready for approval' : 'كل المسودات جاهزة لاعتماد المدير'
              : isEn ? 'Checking department policies…' : 'جاري التحقق من الأقسام...'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* 2. SUPPORT PANE — Authentic Customer Ticket, Warranty Lookup & Bilingual Draft */
function SupportPane({
  beat,
  lang,
  onDetailsClick,
}: {
  beat: number;
  lang: Lang;
  onDetailsClick: () => void;
}) {
  const isEn = lang === 'en';

  return (
    <div className="relative h-full bg-[#F6FAF8] border-e border-[#E1EAE5] p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 overflow-hidden text-start">
      {/* Ticket Inbox Header */}
      <div className="rounded-xl bg-white border border-[#E2ECE7] px-2.5 py-1.5 flex items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="px-1.5 py-0.5 rounded bg-[#E6F4EE] text-[#059669] text-[8px] font-mono font-bold shrink-0">
            SR-4082
          </span>
          <span className="text-[9px] sm:text-[10px] font-bold text-[#14191D] truncate">
            {isEn ? 'Warranty Replacement' : 'طلب استبدال ضمان'}
          </span>
        </div>
        <span
          className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
            beat >= 3 ? 'bg-[#059669] text-white' : 'bg-[#FEF3C7] text-[#8F6508]'
          }`}
        >
          {beat >= 3 ? (isEn ? 'Ready' : 'للاعتماد') : isEn ? 'Open' : 'مفتوحة'}
        </span>
      </div>

      {/* Incoming Customer Message */}
      <div className="flex justify-end">
        <div className="rounded-xl rounded-be-xs bg-white border border-[#DCE6E1] px-2.5 py-1.5 sm:py-2 max-w-[92%] shadow-2xs">
          <div className="text-[8px] text-[#059669] font-mono font-bold mb-0.5">
            {isEn ? 'Customer · INV-8812' : 'العميل · INV-8812'}
          </div>
          <p className="text-[9px] sm:text-[11px] text-[#14191D] leading-snug font-medium">
            {isEn
              ? 'Device stopped after 11 months. Is replacement covered?'
              : 'توقف الجهاز بعد 11 شهراً، هل يشمله الضمان للاستبدال؟'}
          </p>
        </div>
      </div>

      {/* Warranty Coverage Progress Card */}
      <div
        className={`rounded-xl border px-2.5 py-2 transition-all duration-500 space-y-1.5 ${
          beat >= 2 ? 'bg-[#ECF7F2] border-[#A7DFC5]' : 'bg-white border-[#E2ECE7]'
        }`}
      >
        <div className="flex items-center justify-between gap-1 text-[8px] sm:text-[10px]">
          <span className="inline-flex items-center gap-1 font-bold text-[#064E3B] truncate">
            <BadgeCheck className={`w-3.5 h-3.5 shrink-0 ${beat >= 2 ? 'text-[#059669]' : 'text-slate-300'}`} />
            {beat >= 2
              ? isEn ? 'Warranty Active · Eligible' : 'الضمان سارٍ ومؤهل للاستبدال'
              : isEn ? 'Checking 12-month policy…' : 'جاري فحص مدة الضمان...'}
          </span>
          <span className="font-mono font-bold text-[#059669] shrink-0">
            {beat >= 2 ? (isEn ? '29d left' : '29 يوم') : '—'}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white overflow-hidden border border-[#DCE6E1]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#34D399] transition-all duration-700"
            style={{ width: beat >= 2 ? '91%' : '22%' }}
          />
        </div>
      </div>

      {/* Prepared Bilingual Reply Composer */}
      <div
        className={`rounded-xl bg-white border p-2 sm:p-2.5 space-y-1 transition-all duration-500 shadow-2xs ${
          beat >= 2 ? 'border-[#059669]/50 opacity-100' : 'border-[#E2ECE7] opacity-55'
        }`}
      >
        <div className="flex items-center justify-between text-[8px] sm:text-[9px]">
          <span className="font-bold text-[#065F46]">
            {isEn ? 'Prepared Draft · AR & EN' : 'مسودة الرد · عربية وإنجليزية'}
          </span>
          <span className="text-slate-400">{beat >= 3 ? (isEn ? 'Queued' : 'معلّق للإشراف') : '···'}</span>
        </div>
        <p className="text-[8px] sm:text-[10px] text-[#334155] leading-snug line-clamp-2">
          {beat >= 2
            ? isEn
              ? 'Your unit qualifies under standard warranty. Supervisor will confirm dispatch shortly.'
              : 'جهازكم مؤهل للاستبدال ضمن الضمان القياسي. سيؤكد المشرف الشحن فور الاعتماد.'
            : isEn
              ? 'Waiting for policy verification…'
              : 'بانتظار نتيجة التحقق من السياسة...'}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onDetailsClick}
          className="px-2.5 sm:px-3 py-1 rounded-full bg-[#14191D] hover:bg-[#064E3B] text-white text-[9px] sm:text-[10px] font-bold shadow-sm cursor-pointer transition-colors"
        >
          {isEn ? 'Ticket' : 'التذكرة'}
        </button>
        <span className="text-[8px] sm:text-[9px] text-[#059669] font-semibold">
          {beat >= 3 ? (isEn ? 'Zero unapproved sends' : 'لا إرسال قبل اعتماد المشرف') : ''}
        </span>
      </div>
    </div>
  );
}

/* 3. SALES PANE — Authentic CRM Revenue Charts, Sparkline & Pipeline Stages */
function SalesPane({
  beat,
  lang,
  onDetailsClick,
}: {
  beat: number;
  lang: Lang;
  onDetailsClick: () => void;
}) {
  const isEn = lang === 'en';
  const progressed = beat >= 2;

  return (
    <div className="relative h-full bg-[#F6FAF8] border-e border-[#E1EAE5] p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 overflow-hidden text-start">
      {/* Top 2 KPI Cards matching screenshot CRM vibe */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white border border-[#E2ECE7] p-2 sm:p-2.5 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-bold text-[#334155]">
            <span className="truncate">{isEn ? 'Lead Fit Score' : 'ملاءمة العميل'}</span>
            <span className="text-[8px] font-mono text-[#059669]">{progressed ? 'OK' : '···'}</span>
          </div>
          <div className="text-base sm:text-xl font-extrabold text-[#14191D] tabular-nums leading-none">
            {progressed ? '92%' : '54%'}
          </div>
          <svg viewBox="0 0 120 30" className="w-full h-5 sm:h-7 overflow-visible">
            <defs>
              <linearGradient id="salesSpark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d={progressed ? 'M0,25 Q30,22 55,14 T95,8 T120,3 L120,30 L0,30 Z' : 'M0,26 Q35,23 70,20 T120,17 L120,30 L0,30 Z'}
              fill="url(#salesSpark)"
              className="transition-all duration-700"
            />
            <path
              d={progressed ? 'M0,25 Q30,22 55,14 T95,8 T120,3' : 'M0,26 Q35,23 70,20 T120,17'}
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="transition-all duration-700"
            />
            <circle cx={progressed ? 120 : 70} cy={progressed ? 3 : 20} r="3" fill="#D4AF37" stroke="#FFF" strokeWidth="1.4" />
          </svg>
        </div>

        <div className="rounded-xl bg-white border border-[#E2ECE7] p-2 sm:p-2.5 shadow-2xs flex flex-col justify-between">
          <span className="text-[9px] sm:text-[10px] font-bold text-[#334155] truncate">
            {isEn ? 'Opportunity' : 'الفرصة النشطة'}
          </span>
          <div>
            <div className="text-[10px] sm:text-xs font-extrabold text-[#14191D] truncate">OPP-1194</div>
            <div className="text-[8px] sm:text-[9px] text-[#475569] truncate">
              {isEn ? '4 Branches · Q2' : '4 فروع · الربع القادم'}
            </div>
          </div>
          <span
            className={`w-fit px-2 py-0.5 rounded-full text-[8px] font-bold ${
              progressed ? 'bg-[#E6F4EE] text-[#065F46]' : 'bg-[#F1F5F3] text-slate-500'
            }`}
          >
            {progressed ? (isEn ? 'Discovery' : 'اجتماع استكشاف') : (isEn ? 'New Lead' : 'عميل جديد')}
          </span>
        </div>
      </div>

      {/* Bottom 2 Cards: Stage Bar Chart + Discovery Brief */}
      <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
        <div className="col-span-7 rounded-xl bg-white border border-[#E2ECE7] p-2 sm:p-2.5 shadow-2xs flex flex-col justify-between">
          <div className="text-[9px] sm:text-[10px] font-bold text-[#334155] truncate">
            {isEn ? 'Qualification Rubric' : 'معايير التأهيل'}
          </div>
          <div className="space-y-1.5 my-auto pt-1">
            {[
              { label: isEn ? 'Budget' : 'الميزانية', pct: progressed ? 88 : 26 },
              { label: isEn ? 'Scope' : 'النطاق', pct: progressed ? 96 : 30 },
              { label: isEn ? 'Timeline' : 'التوقيت', pct: progressed ? 82 : 20 },
              { label: isEn ? 'Fit' : 'الملاءمة', pct: progressed ? 92 : 18 },
            ].map((b) => (
              <div key={b.label} className="grid grid-cols-12 items-center gap-1">
                <span className="col-span-4 text-[8px] sm:text-[9px] text-[#475569] truncate">{b.label}</span>
                <div className="col-span-8 h-2 rounded-sm bg-[#EEF4F1] overflow-hidden">
                  <div
                    className="h-full rounded-sm bg-[#059669] transition-all duration-700"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 rounded-xl bg-white border border-[#E2ECE7] p-2 sm:p-2.5 shadow-2xs flex flex-col justify-between">
          <div className="text-[9px] sm:text-[10px] font-bold text-[#334155] truncate">
            {isEn ? 'Next Action' : 'الخطوة التالية'}
          </div>
          <div className="space-y-1 my-auto">
            {[
              { t: isEn ? 'Profile mapped' : 'تحليل الملف', ok: beat >= 0 },
              { t: isEn ? 'CRM updated' : 'تحديث CRM', ok: progressed },
              { t: isEn ? 'Agenda ready' : 'جدول الاجتماع', ok: beat >= 3 },
            ].map((item) => (
              <div key={item.t} className="flex items-center gap-1 text-[8px] sm:text-[9px]">
                <span
                  className={`w-2.5 h-2.5 rounded-full flex items-center justify-center shrink-0 ${
                    item.ok ? 'bg-[#059669] text-white' : 'bg-slate-200'
                  }`}
                >
                  {item.ok && <Check className="w-2 h-2 stroke-[3]" />}
                </span>
                <span className={`truncate ${item.ok ? 'text-[#064E3B] font-semibold' : 'text-slate-400'}`}>
                  {item.t}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onDetailsClick}
        className="w-fit px-2.5 sm:px-3 py-1 rounded-full bg-[#14191D] hover:bg-[#064E3B] text-white text-[9px] sm:text-[10px] font-bold shadow-sm cursor-pointer transition-colors"
      >
        {isEn ? 'Pipeline' : 'المسار'}
      </button>
    </div>
  );
}

/* 4. FINANCE PANE — Authentic Side-by-Side INV vs PO Reconciliation Table */
function FinancePane({
  beat,
  lang,
  onDetailsClick,
}: {
  beat: number;
  lang: Lang;
  onDetailsClick: () => void;
}) {
  const isEn = lang === 'en';
  const rows = [
    { item: isEn ? '01 · Core License' : '01 · ترخيص أساسي', inv: '1', po: '1', diff: false },
    { item: isEn ? '02 · Branch Units' : '02 · وحدات الفروع', inv: '12', po: '10', diff: true },
    { item: isEn ? '03 · Setup Fee' : '03 · رسوم الإعداد', inv: '1', po: '1', diff: false },
  ];

  return (
    <div className="relative h-full bg-[#F6FAF8] border-e border-[#E1EAE5] p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 overflow-hidden text-start">
      {/* Header Document Pair */}
      <div className="rounded-xl bg-white border border-[#E2ECE7] px-2.5 py-1.5 flex items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-1.5 min-w-0 font-mono text-[9px] sm:text-[10px] font-bold">
          <span className="text-[#14191D]">INV-2041</span>
          <span className="text-slate-300">⇄</span>
          <span className="text-[#059669]">PO-882</span>
        </div>
        <span
          className={`px-1.5 py-0.5 rounded text-[8px] font-bold shrink-0 ${
            beat >= 2 ? 'bg-[#FEF3C7] text-[#92400E]' : 'bg-[#E6F4EE] text-[#065F46]'
          }`}
        >
          {beat >= 2 ? (isEn ? 'HOLD' : 'معلّق') : isEn ? 'AUDIT' : 'فحص'}
        </span>
      </div>

      {/* Live Scanning Ledger Table */}
      <div className="relative rounded-xl bg-white border border-[#D4E2DC] overflow-hidden shadow-2xs flex-1 flex flex-col justify-center">
        {beat <= 1 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#059669] to-transparent shadow-[0_0_12px_rgba(5,150,105,0.7)] animate-scan-beam z-10"
          />
        )}

        <div className="grid grid-cols-12 bg-[#F4F9F6] border-b border-[#E2ECE7] px-2 sm:px-2.5 py-1.5 text-[8px] sm:text-[9px] font-bold text-[#475569]">
          <span className="col-span-6">{isEn ? 'Line Item' : 'البند'}</span>
          <span className="col-span-2 text-center font-mono">INV</span>
          <span className="col-span-2 text-center font-mono text-[#059669]">PO</span>
          <span className="col-span-2 text-center">{isEn ? 'OK' : 'الحالة'}</span>
        </div>

        <div className="divide-y divide-[#EEF3F0]">
          {rows.map((r) => {
            const flag = r.diff && beat >= 2;
            const ok = !r.diff && beat >= 1;
            return (
              <div
                key={r.item}
                className={`grid grid-cols-12 items-center px-2 sm:px-2.5 py-2 sm:py-2.5 text-[9px] sm:text-[10px] transition-all duration-500 ${
                  flag
                    ? 'bg-[#FEF3C7]/90 text-[#78350F] font-bold'
                    : ok
                      ? 'bg-white text-[#14191D]'
                      : 'bg-white text-slate-400'
                }`}
              >
                <span className="col-span-6 truncate">{r.item}</span>
                <span className={`col-span-2 text-center font-mono ${flag ? 'text-[#B45309]' : ''}`}>{r.inv}</span>
                <span className="col-span-2 text-center font-mono text-[#059669] font-bold">{r.po}</span>
                <span className="col-span-2 flex justify-center">
                  {flag ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-[#B45309]" />
                  ) : ok ? (
                    <Check className="w-3.5 h-3.5 text-[#059669] stroke-[3]" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Variance & Hold Shield Strip */}
      <div
        className={`rounded-xl px-2.5 py-2 border flex items-center justify-between gap-2 transition-all duration-500 ${
          beat >= 2
            ? 'bg-[#FFFBEB] border-[#E5C158] text-[#78350F]'
            : 'bg-white border-[#E2ECE7] text-[#475569]'
        }`}
      >
        <div className="flex items-center gap-1.5 text-[8px] sm:text-[10px] font-bold min-w-0">
          <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${beat >= 2 ? 'text-[#B45309]' : 'text-[#059669]'}`} />
          <span className="truncate">
            {beat >= 3
              ? isEn ? 'Payout held · Sent to controller' : 'تم تعليق الصرف للمراقب المالي'
              : beat >= 2
                ? isEn ? '+2 billed units variance found' : 'رصد فرق (+2 وحدة) في البند 02'
                : isEn ? 'Matching quantities & tax…' : 'جاري مطابقة الكميات والبنود...'}
          </span>
        </div>
        {beat >= 2 && (
          <span className="px-1.5 py-0.5 rounded bg-[#FDE68A] font-mono text-[8px] font-extrabold shrink-0">
            +2
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onDetailsClick}
        className="w-fit px-2.5 sm:px-3 py-1 rounded-full bg-[#14191D] hover:bg-[#064E3B] text-white text-[9px] sm:text-[10px] font-bold shadow-sm cursor-pointer transition-colors"
      >
        {isEn ? 'Audit' : 'التدقيق'}
      </button>
    </div>
  );
}

/* 5. OPERATIONS PANE — Authentic Connected 4-Stage Workflow Flow & Timestamp Log */
function OperationsPane({
  beat,
  lang,
  onDetailsClick,
}: {
  beat: number;
  lang: Lang;
  onDetailsClick: () => void;
}) {
  const isEn = lang === 'en';
  const nodes = [
    { label: isEn ? 'Intake' : 'الاستلام', ok: beat >= 0 },
    { label: isEn ? 'Procure' : 'المشتريات', ok: beat >= 1 },
    { label: isEn ? 'Legal' : 'القانونية', ok: beat >= 2 },
    { label: isEn ? 'Audit' : 'التوثيق', ok: beat >= 3 },
  ];
  const logs = [
    { time: '09:41', msg: isEn ? 'Tax & CR packet confirmed' : 'اكتمال السجل التجاري والشهادة الضريبية' },
    { time: '09:42', msg: isEn ? 'Procurement review signed' : 'اعتماد مراجعة المشتريات' },
    { time: '09:43', msg: isEn ? 'Legal SLA reminder routed' : 'تنبيه متابعة للشؤون القانونية' },
    { time: '09:44', msg: isEn ? 'Timestamped audit trail saved' : 'حفظ السجل الزمني للتدقيق' },
  ];

  return (
    <div className="relative h-full bg-[#F6FAF8] border-e border-[#E1EAE5] p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 overflow-hidden text-start">
      {/* Header */}
      <div className="rounded-xl bg-white border border-[#E2ECE7] px-2.5 py-1.5 flex items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <Workflow className="w-3.5 h-3.5 text-[#059669] shrink-0" />
          <span className="text-[9px] sm:text-[10px] font-bold text-[#14191D] truncate">
            {isEn ? 'Vendor Onboarding · WF-309' : 'مسار اعتماد مورد · WF-309'}
          </span>
        </div>
        <span className="font-mono text-[8px] font-bold text-[#059669] shrink-0">{beat + 1}/4</span>
      </div>

      {/* Connected 4-Node Flow Strip */}
      <div className="rounded-xl bg-white border border-[#E2ECE7] p-2 sm:p-3 space-y-2 shadow-2xs">
        <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
          {nodes.map((n, i) => {
            const active = i === beat;
            const passed = i < beat;
            return (
              <div
                key={n.label}
                className={`rounded-lg py-1.5 sm:py-2 px-1 text-center border transition-all duration-500 ${
                  active
                    ? 'bg-[#059669] border-[#059669] text-white shadow-sm'
                    : passed
                      ? 'bg-[#E6F4EE] border-[#A7DFC5] text-[#065F46]'
                      : 'bg-[#F8FAF9] border-[#E2ECE7] text-slate-400'
                }`}
              >
                <div className="text-[8px] sm:text-[9px] font-bold truncate">{n.label}</div>
                <div className="mt-0.5 flex justify-center">
                  {passed ? (
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  ) : active ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FEF3C7] animate-pulse" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-1.5 rounded-full bg-[#EEF4F1] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#D4AF37] transition-all duration-700"
            style={{ width: `${((beat + 1) / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Live Timestamped Activity Drawer */}
      <div className="rounded-xl bg-white border border-[#DCE6E1] divide-y divide-[#EEF3F0] overflow-hidden shadow-2xs flex-1 flex flex-col justify-center">
        {logs.map((entry, idx) => {
          const shown = idx <= beat;
          return (
            <div
              key={entry.time}
              className={`px-2 sm:px-2.5 py-1.5 flex items-center justify-between gap-2 text-[8px] sm:text-[10px] transition-all duration-500 ${
                shown ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${shown ? 'bg-[#059669]' : 'bg-slate-300'}`} />
                <span className={`truncate ${shown ? 'text-[#14191D] font-medium' : 'text-slate-400'}`}>
                  {entry.msg}
                </span>
              </div>
              <span dir="ltr" className="font-mono text-[8px] text-[#059669] font-bold shrink-0">
                {entry.time}
              </span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onDetailsClick}
        className="w-fit px-2.5 sm:px-3 py-1 rounded-full bg-[#14191D] hover:bg-[#064E3B] text-white text-[9px] sm:text-[10px] font-bold shadow-sm cursor-pointer transition-colors"
      >
        {isEn ? 'Logs' : 'السجل'}
      </button>
    </div>
  );
}

/* Service-specific switcher keeping exact split-screen geometry */
function ServiceViewport({
  scene,
  beat,
  lang,
  onDetailsClick,
}: {
  scene: SceneConfig;
  beat: number;
  lang: Lang;
  onDetailsClick: () => void;
}) {
  switch (scene.id) {
    case 'support':
      return <SupportPane beat={beat} lang={lang} onDetailsClick={onDetailsClick} />;
    case 'sales':
      return <SalesPane beat={beat} lang={lang} onDetailsClick={onDetailsClick} />;
    case 'accounting':
      return <FinancePane beat={beat} lang={lang} onDetailsClick={onDetailsClick} />;
    case 'operations':
      return <OperationsPane beat={beat} lang={lang} onDetailsClick={onDetailsClick} />;
    default:
      return <OverviewPane beat={beat} lang={lang} onDetailsClick={onDetailsClick} />;
  }
}

/* RIGHT ASSISTANT CHAT PANEL — Exact Screenshot Layout with Our 3D Cartoon Robot! */
function RobotAssistantPane({
  scene,
  elapsedMs,
  beat,
  lang,
}: {
  scene: SceneConfig;
  elapsedMs: number;
  beat: number;
  lang: Lang;
}) {
  const fullPrompt = scene.prompt[lang];
  // Smooth letter-by-letter typing during beat 1 (1500ms -> 4000ms)
  const typingProgress = Math.max(0, Math.min(1, (elapsedMs - 1400) / 2400));
  const typedText =
    beat === 0
      ? ''
      : beat === 1
        ? fullPrompt.slice(0, Math.ceil(fullPrompt.length * typingProgress))
        : '';

  return (
    <div className="h-full bg-white p-2.5 sm:p-4 flex flex-col justify-between gap-2 overflow-hidden">
      {/* Top Half: Soft Emerald-Mist Aura + Floating 3D Robot Portrait + Greeting */}
      <div className="flex-1 flex flex-col items-center justify-center text-center min-h-0">
        <div className="relative mb-2 sm:mb-2.5">
          {/* Luminous pastel circular backdrop (exact screenshot charm, ENJAZ emerald!) */}
          <div
            className="w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-[#ECF7F2] via-[#D8EFE4] to-[#FEF9E7] border border-[#CBE0D6] flex items-center justify-center p-1 shadow-sm"
          >
            <img
              src={EMPLOYEE_AVATARS[scene.employeeId]}
              alt={scene.botGreeting[lang]}
              className={`w-full h-full rounded-full object-cover object-top transition-transform duration-500 ${
                beat >= 2 ? 'scale-105' : 'animate-float-slow'
              }`}
            />
          </div>
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] absolute -top-0.5 -end-0.5" aria-hidden="true" />
        </div>

        {/* Before beat 2: Clean Greeting | Beat 2+: Crisp live response bubble! */}
        {beat < 2 ? (
          <div className="space-y-0.5 px-1">
            <div className="text-xs sm:text-[15px] font-extrabold text-[#14191D] leading-tight">
              {scene.botGreeting[lang]}
            </div>
            <div className="text-[9px] sm:text-[11px] text-[#526066] leading-snug">
              {lang === 'en' ? 'Your AI teammate inside ENJAZ' : 'موظفك الرقمي داخل المنصة'}
            </div>
          </div>
        ) : (
          <div className="w-full space-y-1.5 px-0.5 animate-panel-in text-start">
            <div className="ms-auto max-w-[92%] rounded-xl rounded-be-xs bg-[#14191D] text-white px-2.5 py-1.5 text-[8px] sm:text-[10px] font-medium leading-snug">
              {fullPrompt}
            </div>
            <div className="me-auto max-w-[96%] rounded-xl rounded-bs-xs bg-[#ECF7F2] border border-[#B8DEC9] text-[#064E3B] px-2.5 py-1.5 text-[8px] sm:text-[10px] font-bold leading-snug flex items-start gap-1.5">
              {beat >= 3 ? (
                <CheckCircle2 className="w-3 h-3 text-[#059669] shrink-0 mt-0.5" />
              ) : (
                <BadgeCheck className="w-3 h-3 text-[#059669] shrink-0 mt-0.5 animate-pulse" />
              )}
              <span>{scene.botReply[lang]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Input Composer Box (exact screenshot shape!) */}
      <div
        className={`rounded-xl border px-2.5 py-2 flex items-center justify-between gap-2 transition-all duration-300 ${
          beat === 1
            ? 'bg-white border-[#059669] ring-2 ring-[#059669]/20 shadow-xs'
            : 'bg-[#F8FAF9] border-[#DCE6E1]'
        }`}
      >
        <div className="text-[9px] sm:text-[11px] truncate min-w-0 flex-1 text-start">
          {typedText ? (
            <span className="text-[#14191D] font-medium">
              {typedText}
              <span className="inline-block w-0.5 h-3 bg-[#059669] align-middle ms-0.5 animate-pulse" />
            </span>
          ) : (
            <span className="text-slate-400">
              {lang === 'en' ? 'Describe your task…' : 'اكتب المهمة أو اسأل...'}
            </span>
          )}
        </div>
        <span
          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            beat === 1 || beat === 2
              ? 'bg-[#059669] text-white'
              : 'bg-[#EAF2EE] text-[#059669]'
          }`}
        >
          <Send className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}

export function HeroSection({
  lang,
  onStartFree,
  onWatchDemo,
  onExploreEmployee,
}: HeroSectionProps) {
  const isEn = lang === 'en';
  const isRtl = lang === 'ar';

  const [activeIndex, setActiveIndex] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const scene = SCENES[activeIndex];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
      setElapsedMs(VIDEO_MS);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + 100;
        if (next >= AUTO_ADVANCE_MS) {
          setActiveIndex((idx) => (idx + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const beat =
    elapsedMs < 1400 ? 0 : elapsedMs < 4100 ? 1 : elapsedMs < 7000 ? 2 : 3;

  const clampedMs = Math.min(elapsedMs, VIDEO_MS);
  const progressPct = (clampedMs / VIDEO_MS) * 100;
  const currentSec = String(Math.floor(clampedMs / 1000)).padStart(2, '0');

  const selectScene = (index: number) => {
    setActiveIndex(index);
    setElapsedMs(0);
    setIsPlaying(true);
  };

  const handlePrev = () => selectScene((activeIndex - 1 + SCENES.length) % SCENES.length);
  const handleNext = () => selectScene((activeIndex + 1) % SCENES.length);

  const handleScrub = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = isRtl
      ? (rect.right - e.clientX) / rect.width
      : (e.clientX - rect.left) / rect.width;
    setElapsedMs(Math.round(Math.max(0, Math.min(1, ratio)) * VIDEO_MS));
  };

  const getTabIcon = (id: SceneId) => {
    switch (id) {
      case 'overview':
        return <Layers className="w-3.5 h-3.5 shrink-0" />;
      case 'support':
        return <Headphones className="w-3.5 h-3.5 shrink-0" />;
      case 'sales':
        return <TrendingUp className="w-3.5 h-3.5 shrink-0" />;
      case 'accounting':
        return <Calculator className="w-3.5 h-3.5 shrink-0" />;
      default:
        return <Workflow className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  const scrollToShowcase = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="relative royal-hero-bg text-white overflow-x-clip">
      {/* Slim Top Announcement Ribbon */}
      <div className="bg-[#14191D] border-b border-[#D4AF37]/25 text-white text-center px-4 py-2 text-xs sm:text-[13px] font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
          <span>
            {isEn
              ? 'See how ENJAZ FORCE runs real company workflows end to end.'
              : 'شاهد كيف تدير ENJAZ FORCE مسارات عمل شركتك من البداية وحتى الاعتماد.'}
          </span>
          <button
            type="button"
            onClick={scrollToShowcase}
            className="underline underline-offset-4 font-bold text-[#F3DE9B] hover:text-white cursor-pointer whitespace-nowrap"
          >
            {isEn ? 'See how it works' : 'استكشف طريقة العمل'}
          </button>
        </div>
      </div>

      {/* Main Centered Monumental Hero Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-12 text-center">
        <h1 className="mx-auto max-w-4xl text-[clamp(2.35rem,5vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
          <span>{isEn ? 'Meet Your AI' : 'موظفوك الرقميون.'}</span>
          <br />
          <span className="text-[#E5C158]">
            {isEn ? 'Digital Workforce' : 'قوة أعمالك القادمة.'}
          </span>
        </h1>

        <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-[#DCE5E0] leading-relaxed font-medium">
          {isEn
            ? 'Your digital employees, your team, your data — working together inside ENJAZ FORCE so every customer interaction and operation runs at its best.'
            : 'موظفوك الرقميون، فريقك البشري، وبياناتك — يعملون معاً داخل ENJAZ FORCE لإنجاز خدمة العملاء والمبيعات والعمليات بدقة وإشراف كامل.'}
        </p>

        {/* Centered Signature Dual Pill Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onStartFree}
            className="px-7 py-3 rounded-full bg-white text-[#064E3B] font-bold text-sm sm:text-[15px] hover:bg-[#EAF2EE] transition-colors cursor-pointer shadow-[0_10px_28px_rgba(2,20,71,0.3)] whitespace-nowrap"
          >
            {isEn ? 'Start for Free' : 'ابدأ مجاناً'}
          </button>
          <button
            type="button"
            onClick={onWatchDemo}
            className="px-7 py-3 rounded-full bg-[#1A2320] hover:bg-[#065F46] text-white border border-white/25 font-bold text-sm sm:text-[15px] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isEn ? 'See How It Works' : 'شاهد العرض التوضيحي'}
          </button>
        </div>

        {/* Sub-headline directly above the Compact Framed Video Window */}
        <h2
          id="how-it-works"
          className="scroll-mt-20 mt-11 sm:mt-14 mx-auto max-w-3xl text-lg sm:text-2xl lg:text-[28px] font-bold text-white tracking-tight"
        >
          {isEn
            ? 'See what’s possible when every part of your business works together'
            : 'اكتشف ما يمكن تحقيقه عندما تعمل جميع أجزاء عملك معاً'}
        </h2>

        {/* COMPACT FRAMED SCREENCAST WINDOW — Exact Reference Proportions + ENJAZ Palette! */}
        <div className="relative mt-6 mx-auto max-w-[940px]">
          {/* Subtle Floating Gold Sparkles on outer edges (matching screenshot charm!) */}
          <Sparkles
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -start-6 top-[32%] w-8 h-8 text-[#E5C158] drop-shadow-[0_4px_12px_rgba(212,175,55,0.55)] animate-float-slow z-20"
          />
          <Sparkles
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -end-6 bottom-[18%] w-9 h-9 text-[#F3DE9B] drop-shadow-[0_4px_12px_rgba(212,175,55,0.55)] animate-float-delayed z-20"
          />

          <div className="rounded-[22px] sm:rounded-[26px] bg-[#ECF2EF] p-2 sm:p-3 shadow-[0_30px_80px_rgba(2,20,71,0.48)] border border-white/80">
            {/* Single Tight Top Pill Control Row */}
            <div className="flex items-center justify-between gap-1.5 pb-2 overflow-x-auto no-scrollbar">
              <div
                className="flex items-center gap-1 sm:gap-1.5 shrink-0"
                role="tablist"
                aria-label={isEn ? 'Interactive video scenes' : 'مشاهد العرض التوضيحي'}
              >
                {SCENES.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => selectScene(idx)}
                      className={`inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-white text-[#064E3B] shadow-sm ring-2 ring-[#059669]/55'
                          : 'bg-white/75 text-[#334155] hover:bg-white hover:text-[#14191D]'
                      }`}
                    >
                      {getTabIcon(item.id)}
                      <span>{item.tabLabel[lang]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 shrink-0 ms-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={isEn ? 'Previous scene' : 'المشهد السابق'}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#14191D] hover:bg-[#E6F4EE] flex items-center justify-center cursor-pointer shadow-xs"
                >
                  {isRtl ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={isEn ? 'Next scene' : 'المشهد التالي'}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#14191D] hover:bg-[#E6F4EE] flex items-center justify-center cursor-pointer shadow-xs"
                >
                  {isRtl ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? (isEn ? 'Pause' : 'إيقاف مؤقت') : (isEn ? 'Play' : 'تشغيل')}
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#059669] hover:bg-[#E6F4EE] flex items-center justify-center cursor-pointer shadow-xs"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={onStartFree}
                  className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ms-0.5"
                >
                  {isEn ? 'Watch all demos' : 'ابدأ تجربتك الآن'}
                </button>
              </div>
            </div>

            {/* SPLIT-SCREEN LIVE APP VIDEO VIEWPORT — Compact Exact Reference Height! */}
            <div className="relative rounded-[14px] sm:rounded-[16px] bg-white border border-[#D4E2DC] shadow-inner overflow-hidden h-[250px] sm:h-[340px] lg:h-[385px]">
              {/* Animated Screencast Mouse Pointer */}
              <ScreencastCursor stage={beat} isRtl={isRtl} />

              <div
                key={scene.id}
                className="grid grid-cols-12 h-full animate-panel-in"
              >
                {/* Left/Start 7 cols: Dedicated Service Demo UI */}
                <div className="col-span-7 h-full min-w-0">
                  <ServiceViewport
                    scene={scene}
                    beat={beat}
                    lang={lang}
                    onDetailsClick={() => onExploreEmployee(scene.employeeId)}
                  />
                </div>

                {/* Right/End 5 cols: Adorable 3D Robot Companion Chat Panel */}
                <div className="col-span-5 h-full min-w-0">
                  <RobotAssistantPane
                    scene={scene}
                    elapsedMs={elapsedMs}
                    beat={beat}
                    lang={lang}
                  />
                </div>
              </div>

              {/* Ultra-Slim Corner Timer Watermark */}
              <div
                dir="ltr"
                className="pointer-events-none absolute top-2 end-2 z-20 px-1.5 py-0.5 rounded bg-white/90 border border-[#E2ECE7] text-[8px] sm:text-[9px] font-mono font-bold text-[#065F46] tabular-nums shadow-2xs flex items-center gap-1"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-[#059669] animate-pulse' : 'bg-slate-300'}`} />
                <span>00:{currentSec}/00:10</span>
              </div>

              {/* Clickable Sleek Hairline Scrubber Bar along Bottom Edge */}
              <div
                onClick={handleScrub}
                role="slider"
                aria-label={isEn ? 'Seek preview timeline' : 'تقديم أو إرجاع العرض'}
                aria-valuemin={0}
                aria-valuemax={10}
                aria-valuenow={Math.floor(clampedMs / 1000)}
                tabIndex={0}
                className="absolute inset-x-0 bottom-0 h-1.5 bg-[#E6EFEA]/80 cursor-pointer z-20"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#059669] to-[#D4AF37] transition-all duration-100 ease-linear"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Subtle Honest Caption Row directly below screen */}
            <div className="flex items-center justify-between px-1.5 pt-1.5 text-[9px] sm:text-[10px] text-[#475569]">
              <span className="inline-flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3 h-3 text-[#059669] shrink-0" />
                {isEn
                  ? 'Illustrative preview — human sign-off required before external actions'
                  : 'معاينة توضيحية — يتطلب أي إجراء خارجي اعتماد المشرف'}
              </span>
              <span dir="ltr" className="font-mono font-semibold text-[#065F46] tabular-nums shrink-0">
                {activeIndex + 1}/{SCENES.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Wide Curved Transition into Platform Canvas */}
      <div className="relative h-14 sm:h-20 w-full overflow-hidden -mb-px" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path d="M0,120 L0,78 Q720,-28 1440,78 L1440,120 Z" fill="#F1F5F3" />
        </svg>
      </div>
    </section>
  );
}
