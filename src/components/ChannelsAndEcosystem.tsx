import { useState } from 'react';
import { Code2, Globe, Mail, MessageSquare } from 'lucide-react';
import { CHANNELS_LIST, ECOSYSTEM_CATEGORIES, Lang } from '../data/content';
import { ChannelBrandIcon, EnjazLogoMark } from './IconsAndLogo';

interface ChannelsAndEcosystemProps {
  lang: Lang;
}

export function ChannelsAndEcosystem({ lang }: ChannelsAndEcosystemProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ECOSYSTEM_CATEGORIES[0].id);

  const activeCategory = ECOSYSTEM_CATEGORIES.find((c) => c.id === selectedCategory)!;

  return (
    <>
      {/* SECTION 07 — WORK WHERE YOUR CUSTOMERS ARE */}
      <section className="bg-[#F3F7FD] py-20 lg:py-24 border-b border-slate-200/80 reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1D5EFF]">
                {lang === 'en' ? 'Channels & Workspaces' : 'قنوات التواصل ومساحات العمل'}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
                {lang === 'en'
                  ? 'Your Digital Employees Work Where Your Business Happens.'
                  : 'موظفوك الرقميون يعملون حيث تتواصل مع عملائك.'}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Planned and architecture-ready channel adapters are separated transparently so your team knows what is currently showcased versus scheduled on the integration roadmap.'
                  : 'نفصل بوضوح بين المسارات المهيأة للعرض والتكاملات المخططة على خارطة الطريق حتى يكون فريقك على اطلاع دقيق بحالة كل قناة.'}
              </p>
            </div>
            <div className="text-xs text-slate-500 shrink-0">
              {lang === 'en'
                ? 'Roadmap transparency · No mock live connections'
                : 'شفافية خارطة الطريق · بدون ادعاء ربط مباشر وهمي'}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHANNELS_LIST.map((channel) => {
              const isDemo = channel.status === 'demo';
              return (
                <div
                  key={channel.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#F3F7FD] text-[#071426] flex items-center justify-center shrink-0">
                        {channel.id === 'web' && <Globe className="w-5 h-5 text-[#1D5EFF]" />}
                        {channel.id === 'email' && <Mail className="w-5 h-5 text-[#1D5EFF]" />}
                        {channel.id === 'teams' && <MessageSquare className="w-5 h-5 text-[#1D5EFF]" />}
                        {channel.id === 'api' && <Code2 className="w-5 h-5 text-[#06B6D4]" />}
                        {(channel.id === 'whatsapp' || channel.id === 'slack') && (
                          <ChannelBrandIcon id={channel.id} className="w-5 h-5 text-[#071426]" />
                        )}
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isDemo ? 'text-[#1D5EFF]' : 'text-slate-500'
                        }`}
                      >
                        {isDemo
                          ? lang === 'en'
                            ? 'Concept Preview'
                            : 'مهيأ للعرض'
                          : lang === 'en'
                            ? 'Planned Integration'
                            : 'تكامل مخطط'}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#071426]">
                      {channel.name[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {channel.summary[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08 — INTEGRATION ECOSYSTEM */}
      <section id="integrations" className="bg-white py-20 lg:py-28 border-b border-slate-200/80 reveal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy & Category Selector */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#1D5EFF]">
                  {lang === 'en' ? 'Integration Ecosystem' : 'منظومة التكامل والربط'}
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight leading-tight">
                  {lang === 'en'
                    ? 'Connect the Tools Your Business Already Uses.'
                    : 'اربط الأدوات التي تعتمد عليها مؤسستك بالفعل.'}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {lang === 'en'
                    ? 'ENJAZ Connect sits cleanly between your digital employees and core business layers—governing how records are read, drafted, approved, and updated.'
                    : 'تعمل طبقة ENJAZ Connect بين موظفيك الرقميين وأنظمة مؤسستك الأساسية، لضبط كيفية قراءة السجلات وإعداد المسودات واعتماد التحديثات.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {ECOSYSTEM_CATEGORIES.map((cat) => {
                  const selected = cat.id === selectedCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`text-start px-3.5 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#071426] text-white border-[#071426]'
                          : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      {cat.label[lang]}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#F3F7FD] border border-slate-200/80 p-5">
                <div className="text-sm font-bold text-[#071426]">
                  {activeCategory.label[lang]}
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {activeCategory.detail[lang]}
                </p>
                <div className="mt-3 text-xs font-medium text-[#1D5EFF]">
                  {activeCategory.examples[lang]}
                </div>
              </div>
            </div>

            {/* Right Clean Network Diagram */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#071426] border border-[#0C1F3A] p-6 sm:p-10 overflow-hidden subtle-grid">
                <svg
                  viewBox="0 0 600 420"
                  className="w-full h-auto max-h-[420px]"
                  role="img"
                  aria-label={
                    lang === 'en'
                      ? 'ENJAZ FORCE integration ecosystem architecture diagram'
                      : 'مخطط معماري لمنظومة تكاملات ENJAZ FORCE'
                  }
                >
                  {/* Subtle orbital rings */}
                  <circle cx="300" cy="210" r="145" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
                  <circle cx="300" cy="210" r="88" fill="none" stroke="rgba(6,182,212,0.22)" strokeWidth="1" strokeDasharray="4 4" />

                  {/* Connection lines + animated signal packets */}
                  {[
                    { id: 'crm', x: 110, y: 78 },
                    { id: 'messaging', x: 490, y: 78 },
                    { id: 'email', x: 80, y: 210 },
                    { id: 'erp', x: 520, y: 210 },
                    { id: 'knowledge', x: 110, y: 342 },
                    { id: 'webhooks', x: 490, y: 342 },
                  ].map((node) => {
                    const active = node.id === selectedCategory;
                    return (
                      <g key={node.id}>
                        <line
                          x1="300"
                          y1="210"
                          x2={node.x}
                          y2={node.y}
                          stroke={active ? 'rgba(6,182,212,0.55)' : 'rgba(255,255,255,0.16)'}
                          strokeWidth={active ? 2.5 : 1.25}
                        />
                        <line
                          x1="300"
                          y1="210"
                          x2={node.x}
                          y2={node.y}
                          pathLength={100}
                          stroke={active ? '#7DD3FC' : '#1D5EFF'}
                          strokeWidth={active ? 3 : 2}
                          strokeLinecap="round"
                          className="animate-packet-flow"
                        />
                      </g>
                    );
                  })}

                  {/* Outer interactive category nodes */}
                  {[
                    { id: 'crm', x: 110, y: 78 },
                    { id: 'messaging', x: 490, y: 78 },
                    { id: 'email', x: 80, y: 210 },
                    { id: 'erp', x: 520, y: 210 },
                    { id: 'knowledge', x: 110, y: 342 },
                    { id: 'webhooks', x: 490, y: 342 },
                  ].map((node) => {
                    const cat = ECOSYSTEM_CATEGORIES.find((c) => c.id === node.id)!;
                    const active = node.id === selectedCategory;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedCategory(node.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={node.x - 74}
                          y={node.y - 26}
                          width="148"
                          height="52"
                          rx="12"
                          fill={active ? '#1D5EFF' : '#0C1F3A'}
                          stroke={active ? '#7DD3FC' : 'rgba(255,255,255,0.18)'}
                          strokeWidth="1.25"
                        />
                        <text
                          x={node.x}
                          y={node.y + 4}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="12"
                          fontWeight="600"
                        >
                          {cat.label[lang]}
                        </text>
                      </g>
                    );
                  })}

                  {/* Center Hub */}
                  <circle cx="300" cy="210" r="56" fill="#0C1F3A" stroke="#1D5EFF" strokeWidth="2" />
                  <circle cx="300" cy="210" r="44" fill="#FFFFFF" />
                  <text
                    x="300"
                    y="206"
                    textAnchor="middle"
                    fill="#071426"
                    fontSize="13"
                    fontWeight="700"
                  >
                    ENJAZ
                  </text>
                  <text
                    x="300"
                    y="224"
                    textAnchor="middle"
                    fill="#1D5EFF"
                    fontSize="10"
                    fontWeight="600"
                  >
                    CONNECT
                  </text>
                </svg>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-300">
                  <EnjazLogoMark className="w-5 h-5" />
                  <span>
                    {lang === 'en'
                      ? 'Architectural concept diagram — select any domain node to inspect.'
                      : 'مخطط معماري توضيحي — اضغط على أي نطاق لعرض تفاصيله.'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
