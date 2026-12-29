import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { EmployeeProfile, Lang, PRICING_TIERS } from '../data/content';
import { AvatarImage } from './IconsAndLogo';

interface ModalBackdropProps {
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

function ModalShell({ onClose, children, maxWidth = 'max-w-xl' }: ModalBackdropProps) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0B0D0F]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 animate-panel-in`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 end-4 w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function EmployeeDetailModal({
  lang,
  employee,
  onClose,
  onDeploy,
}: {
  lang: Lang;
  employee: EmployeeProfile;
  onClose: () => void;
  onDeploy: (id: string) => void;
}) {
  return (
    <ModalShell onClose={onClose} maxWidth="max-w-2xl">
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pe-8">
          <div className="w-20 h-20 rounded-2xl bg-[#0E1214] border border-slate-200/80 p-2 flex items-center justify-center shrink-0">
            <AvatarImage
              src={employee.avatar}
              alt={employee.roleTitle[lang]}
              accent={employee.accent}
              fit="contain"
              className="w-full h-full bg-transparent"
            />
          </div>
          <div>
            <div className="text-xs text-slate-500">
              {employee.department[lang]} · {employee.specialization[lang]}
            </div>
            <h3 className="text-2xl font-bold text-[#111518] mt-0.5">
              {employee.roleTitle[lang]}
            </h3>
            <p className="text-sm font-medium text-[#059669]">{employee.name[lang]}</p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{employee.fullOverview[lang]}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          <div>
            <h4 className="text-xs font-bold text-[#111518] mb-2.5">
              {lang === 'en' ? 'Core Responsibilities' : 'المسؤوليات الرئيسية'}
            </h4>
            <ul className="space-y-2">
              {employee.responsibilities[lang].map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                  <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold text-[#111518] mb-1.5">
                {lang === 'en' ? 'Integrations & Readiness' : 'التكاملات والجاهزية'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {employee.integrationsLabel[lang].join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#111518] mb-1.5">
                {lang === 'en' ? 'Supported / Planned Channels' : 'القنوات المدعومة والمخططة'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {employee.channelsLabel[lang].join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#F2F6F4] border border-slate-200/80 p-4 space-y-2">
          <div className="text-xs font-semibold text-[#111518]">
            {lang === 'en' ? 'Example Assignment Prompt' : 'مثال لمهمة عمل'}
          </div>
          <p className="text-xs text-slate-700 leading-relaxed italic">
            “{employee.samplePrompt[lang]}”
          </p>
        </div>

        <div className="flex items-start gap-2.5 text-xs text-slate-600">
          <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
          <span>{employee.approvalNote[lang]}</span>
        </div>

        <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {lang === 'en' ? 'Close' : 'إغلاق'}
          </button>
          <button
            type="button"
            onClick={() => onDeploy(employee.id)}
            className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold cursor-pointer"
          >
            {lang === 'en' ? 'Deploy This Employee' : 'تفعيل هذا الموظف'}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function AuthOrDemoModal({
  lang,
  mode,
  selectedRoleName,
  onClose,
}: {
  lang: Lang;
  mode: 'signin' | 'signup' | 'demo' | 'deploy';
  selectedRoleName?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(
        lang === 'en'
          ? 'Please enter a valid work email address.'
          : 'يرجى إدخال بريد إلكتروني صحيح للعمل.'
      );
      return;
    }
    if ((mode === 'demo' || mode === 'signup' || mode === 'deploy') && !name.trim()) {
      setError(
        lang === 'en' ? 'Please enter your name.' : 'يرجى إدخال اسمك الكامل.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const title =
    mode === 'signin'
      ? lang === 'en'
        ? 'Sign In to ENJAZ FORCE'
        : 'تسجيل الدخول إلى ENJAZ FORCE'
      : mode === 'deploy'
        ? lang === 'en'
          ? `Configure ${selectedRoleName ?? 'Digital Employee'}`
          : `تهيئة ${selectedRoleName ?? 'الموظف الرقمي'}`
        : mode === 'demo'
          ? lang === 'en'
            ? 'Book a Guided Demo'
            : 'احجز عرضاً تعريفياً'
          : lang === 'en'
            ? 'Start Building Your Workforce'
            : 'ابدأ بناء قوتك العاملة الرقمية';

  const subtitle =
    mode === 'signin'
      ? lang === 'en'
        ? 'Interactive preview interface — no live authentication backend is connected on this landing page.'
        : 'واجهة معاينة تفاعلية — لا يوجد خادم مصادقة مباشر مرتبط بهذه الصفحة حالياً.'
      : lang === 'en'
        ? 'Leave your work details to preview the onboarding request flow. Submissions are simulated locally inside this showcase.'
        : 'أدخل بيانات عملك لمعاينة نموذج طلب التهيئة. تتم محاكاة الإرسال محلياً داخل هذا العرض.';

  return (
    <ModalShell onClose={onClose} maxWidth="max-w-md">
      <div className="p-6 sm:p-8">
        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E8F2EC] text-[#059669] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#111518]">
              {lang === 'en' ? 'Request Recorded (Preview)' : 'تم تسجيل الطلب (معاينة)'}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'en'
                ? 'This landing page runs as a client-side showcase, so no external email was sent. Your validation and request state succeeded.'
                : 'تعمل هذه الصفحة كعرض تفاعلي من طرف العميل فقط، لذا لم تُرسل أي رسالة خارجية. اكتملت عملية التحقق بنجاح.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-xl bg-[#111518] text-white text-sm font-semibold hover:bg-[#059669] transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Return to Page' : 'العودة إلى الصفحة'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="pe-8">
              <h3 className="text-xl font-bold text-[#111518]">{title}</h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{subtitle}</p>
            </div>

            {mode !== 'signin' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'en' ? 'Full Name' : 'الاسم الكامل'}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'en' ? 'Your name' : 'الاسم الكامل'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30 focus:border-[#059669]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'en' ? 'Company (Optional)' : 'اسم الشركة (اختياري)'}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={lang === 'en' ? 'Organization name' : 'اسم المؤسسة'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30 focus:border-[#059669]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'en' ? 'Work Email' : 'البريد الإلكتروني للعمل'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30 focus:border-[#059669]"
              />
            </div>

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {mode === 'signin'
                ? lang === 'en'
                  ? 'Continue'
                  : 'متابعة'
                : mode === 'deploy'
                  ? lang === 'en'
                    ? 'Request Role Configuration'
                    : 'طلب تهيئة الدور'
                  : mode === 'demo'
                    ? lang === 'en'
                      ? 'Submit Demo Request'
                      : 'إرسال طلب العرض'
                    : lang === 'en'
                      ? 'Request Early Access'
                      : 'طلب الوصول المبكر'}
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

export function PricingModal({
  lang,
  onClose,
  onSelectPlan,
}: {
  lang: Lang;
  onClose: () => void;
  onSelectPlan: () => void;
}) {
  return (
    <ModalShell onClose={onClose} maxWidth="max-w-4xl">
      <div className="p-6 sm:p-8">
        <div className="pe-8">
          <p className="text-xs font-semibold text-[#059669]">
            {lang === 'en' ? 'Pricing Framework' : 'إطار الباقات والأسعار'}
          </p>
          <h3 className="text-2xl font-bold text-[#111518] mt-1">
            {lang === 'en'
              ? 'Structured Around Digital Roles, Not Surprise Fees'
              : 'خطط مصممة حسب الأدوار الرقمية بوضوح تام'}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            {lang === 'en'
              ? 'Exact commercial pricing is scoped to role count, integration depth, and deployment governance requirements.'
              : 'يُحدد التسعير النهائي بناءً على عدد الأدوار وعمق التكاملات ومتطلبات الحوكمة الخاصة بمؤسستك.'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
                tier.highlighted
                  ? 'border-[#059669] bg-[#F2F6F4]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <h4 className="text-lg font-bold text-[#111518]">{tier.name[lang]}</h4>
                <div className="mt-1 text-xs font-semibold text-[#059669]">
                  {tier.priceNote[lang]}
                </div>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  {tier.description[lang]}
                </p>
                <ul className="mt-4 space-y-2">
                  {tier.features[lang].map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={onSelectPlan}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  tier.highlighted
                    ? 'bg-[#059669] text-white hover:bg-[#047857]'
                    : 'bg-[#111518] text-white hover:bg-[#059669]'
                }`}
              >
                {lang === 'en' ? 'Request Scoping' : 'اطلب تسعيراً مخصصاً'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

export function LegalModal({
  lang,
  type,
  onClose,
}: {
  lang: Lang;
  type: 'privacy' | 'terms';
  onClose: () => void;
}) {
  const isPrivacy = type === 'privacy';
  return (
    <ModalShell onClose={onClose} maxWidth="max-w-lg">
      <div className="p-6 sm:p-8 space-y-4">
        <h3 className="text-xl font-bold text-[#111518] pe-8">
          {isPrivacy
            ? lang === 'en'
              ? 'Privacy Policy (Summary)'
              : 'سياسة الخصوصية (ملخص)'
            : lang === 'en'
              ? 'Terms of Service (Summary)'
              : 'شروط الاستخدام (ملخص)'}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {isPrivacy
            ? lang === 'en'
              ? 'This showcase website runs locally in your browser without collecting or transmitting personal form entries to third-party servers. Full enterprise data processing agreements are provided during onboarding.'
              : 'يعمل موقع العرض هذا محلياً داخل المتصفح ولا يرسل بيانات النماذج إلى خوادم خارجية. يتم توفير اتفاقيات معالجة البيانات المؤسسية الكاملة عند التعاقد والتهيئة.'
            : lang === 'en'
              ? 'Content presented on this page illustrates ENJAZ FORCE concepts, role templates, and roadmap architecture. Planned integrations and concept previews do not constitute binding feature guarantees prior to written agreement.'
              : 'يعرض هذا الموقع مفاهيم ENJAZ FORCE وقوالب الأدوار وخارطة التكاملات التوضيحية. لا تُعد التكاملات المخططة التزاماً تعاقدياً إلا بموجب اتفاقية مكتوبة.'}
        </p>
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#111518] text-white text-sm font-semibold hover:bg-[#059669] cursor-pointer"
          >
            {lang === 'en' ? 'Understood' : 'حسناً'}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
