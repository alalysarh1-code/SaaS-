import { useEffect, useState } from 'react';
import { CheckCircle2, Info, Play, RotateCcw } from 'lucide-react';
import { DEMO_SCENARIOS, DemoTabId, EMPLOYEES, Lang } from '../data/content';
import { AvatarImage } from './IconsAndLogo';

interface InteractiveDemoProps {
  lang: Lang;
  onDeployRole: (employeeId: string) => void;
}

export function InteractiveDemo({ lang, onDeployRole }: InteractiveDemoProps) {
  const [activeTab, setActiveTab] = useState<DemoTabId>('support');
  const [activeStep, setActiveStep] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState(false);

  const scenario = DEMO_SCENARIOS.find((s) => s.id === activeTab)!;
  const employee = EMPLOYEES.find((e) => e.id === scenario.employeeId)!;

  useEffect(() => {
    if (!isPlaying) return;
    if (activeStep >= scenario.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveStep((prev) => prev + 1);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, activeStep, scenario.steps.length]);

  const handleSelectTab = (id: DemoTabId) => {
    setActiveTab(id);
    setIsPlaying(false);
    setActiveStep(3);
  };

  const handleReplay = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  const copy = {
    kicker: lang === 'en' ? 'Interactive Product Walkthrough' : 'جولة تفاعلية للمنتج',
    title:
      lang === 'en'
        ? 'See How a Digital Employee Executes Real Work'
        : 'شاهد كيف ينفّذ الموظف الرقمي مهام العمل الحقيقية',
    subtitle:
      lang === 'en'
        ? 'Switch departments below to inspect structured tasks, execution steps, workspace context, and human approval checkpoints.'
        : 'اختر أحد الأقسام أدناه لاستعراض المهام المنظمة وخطوات التنفيذ وسياق مساحة العمل ونقاط الاعتماد البشري.',
    disclosure:
      lang === 'en'
        ? 'Illustrative concept demonstration — sample data only, no live external integration connected in this preview.'
        : 'عرض توضيحي للمفهوم — بيانات نموذجية فقط دون اتصال مباشر بأنظمة خارجية في هذه المعاينة.',
    replay: lang === 'en' ? 'Replay Walkthrough' : 'إعادة تشغيل الخطوات',
    running: lang === 'en' ? 'Stepping through...' : 'جارٍ استعراض الخطوات...',
    deployCta: lang === 'en' ? 'Configure This Role' : 'تهيئة هذا الدور',
  };

  return (
    <section id="demo" className="bg-[#F3F7FD] py-20 lg:py-24 border-b border-slate-200/80 reveal-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#1D5EFF]">{copy.kicker}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Selectable Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Department demonstration tabs">
            {DEMO_SCENARIOS.map((item) => {
              const selected = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectTab(item.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5EFF] ${
                    selected
                      ? 'bg-[#071426] text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:text-[#071426] hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {item.tabLabel[lang]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="ms-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-[#1D5EFF] bg-white hover:bg-[#E8F0FF] border border-slate-200/80 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? <Play className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
            <span>{isPlaying ? copy.running : copy.replay}</span>
          </button>
        </div>

        {/* Interactive Stage */}
        <div
          key={scenario.id}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-panel-in"
        >
          {/* Left: Employee & Execution Steps */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <AvatarImage
                    src={employee.avatar}
                    alt={employee.name[lang]}
                    accent={employee.accent}
                    className="w-14 h-14 rounded-xl border border-slate-200"
                  />
                  <div>
                    <div className="text-base font-bold text-[#071426]">
                      {employee.name[lang]}
                    </div>
                    <div className="text-sm text-slate-600">
                      {employee.roleTitle[lang]}
                    </div>
                  </div>
                </div>
                <div className="text-xs font-medium text-slate-500">
                  {scenario.channel[lang]}
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-lg font-bold text-[#071426]">
                  {scenario.taskTitle[lang]}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {scenario.taskSummary[lang]}
                </p>
              </div>

              {/* Execution Step List */}
              <div className="mt-6 space-y-3">
                {scenario.steps.map((step, index) => {
                  const completed = index <= activeStep;
                  const current = index === activeStep;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(index);
                      }}
                      className={`w-full text-start rounded-xl p-4 border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                        current
                          ? 'bg-[#F3F7FD] border-[#1D5EFF]/40'
                          : completed
                            ? 'bg-white border-slate-200/80 hover:border-slate-300'
                            : 'bg-slate-50/70 border-slate-100 opacity-60'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 tabular-nums ${
                          completed
                            ? 'bg-[#1D5EFF] text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#071426]">
                            {step.title[lang]}
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              completed ? 'text-[#1D5EFF]' : 'text-slate-400'
                            }`}
                          >
                            {step.resultLabel[lang]}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {step.detail[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <Info className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{copy.disclosure}</span>
            </div>
          </div>

          {/* Right: Business Workspace Preview */}
          <div className="lg:col-span-5 bg-[#071426] text-white rounded-2xl border border-[#0C1F3A] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {scenario.workspaceTitle[lang]}
                  </div>
                  <div className="text-xs text-slate-400 font-mono tabular-nums mt-0.5">
                    {scenario.mockData.recordCode}
                  </div>
                </div>
                <span className="text-xs font-medium text-[#7DD3FC]">
                  {lang === 'en' ? 'Sample Record' : 'سجل نموذجي'}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-white/10">
                <div>
                  <div className="text-xs text-slate-400">
                    {scenario.mockData.primaryLabel[lang]}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {scenario.mockData.primaryValue[lang]}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">
                    {scenario.mockData.secondaryLabel[lang]}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#7DD3FC]">
                    {scenario.mockData.secondaryValue[lang]}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {scenario.mockData.lines.map((line, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 py-2.5 border-b border-white/10 text-sm"
                  >
                    <span className="text-slate-400">{line.label[lang]}</span>
                    <span className="font-medium text-white text-end tabular-nums">
                      {line.value[lang]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-white/[0.06] border border-white/10 p-4 text-xs text-slate-200 leading-relaxed">
                {scenario.mockData.actionNote[lang]}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-2.5 text-xs text-[#7DD3FC] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{scenario.completionSummary[lang]}</span>
              </div>

              <button
                type="button"
                onClick={() => onDeployRole(employee.id)}
                className="w-full py-3 px-4 rounded-xl bg-[#1D5EFF] hover:bg-[#154AE0] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {copy.deployCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
