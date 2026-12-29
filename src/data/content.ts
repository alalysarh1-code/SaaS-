export type Lang = 'en' | 'ar';

export type EmployeeId =
  | 'support'
  | 'sales'
  | 'marketing'
  | 'accounting'
  | 'hr'
  | 'operations';

export type DemoTabId =
  | 'support'
  | 'sales'
  | 'marketing'
  | 'accounting'
  | 'operations';

export interface EmployeeProfile {
  id: EmployeeId;
  name: Record<Lang, string>;
  roleTitle: Record<Lang, string>;
  specialization: Record<Lang, string>;
  department: Record<Lang, string>;
  departmentKey: 'customer' | 'revenue' | 'backoffice';
  avatar: string;
  accent: string;
  shortDescription: Record<Lang, string>;
  fullOverview: Record<Lang, string>;
  responsibilities: Record<Lang, string[]>;
  channelsLabel: Record<Lang, string[]>;
  integrationsLabel: Record<Lang, string[]>;
  approvalNote: Record<Lang, string>;
  samplePrompt: Record<Lang, string>;
}

export interface DemoScenario {
  id: DemoTabId;
  tabLabel: Record<Lang, string>;
  employeeId: EmployeeId;
  taskTitle: Record<Lang, string>;
  taskSummary: Record<Lang, string>;
  channel: Record<Lang, string>;
  workspaceTitle: Record<Lang, string>;
  workspaceType: 'ticket' | 'pipeline' | 'campaign' | 'invoice' | 'workflow';
  steps: {
    title: Record<Lang, string>;
    detail: Record<Lang, string>;
    resultLabel: Record<Lang, string>;
  }[];
  completionSummary: Record<Lang, string>;
  mockData: {
    recordCode: string;
    primaryLabel: Record<Lang, string>;
    primaryValue: Record<Lang, string>;
    secondaryLabel: Record<Lang, string>;
    secondaryValue: Record<Lang, string>;
    lines: { label: Record<Lang, string>; value: Record<Lang, string> }[];
    actionNote: Record<Lang, string>;
  };
}

export const EMPLOYEE_AVATARS: Record<EmployeeId, string> = {
  support: '/src/assets/images/robot_support_1798532311568.jpg',
  sales: '/src/assets/images/robot_sales_1798532310111.jpg',
  marketing: '/src/assets/images/robot_marketing_1798532311899.jpg',
  accounting: '/src/assets/images/robot_accounting_1798532312036.jpg',
  hr: '/src/assets/images/robot_hr_1798532312777.jpg',
  operations: '/src/assets/images/robot_operations_v2_1798532324351.jpg',
};

export const SCENE_ASSETS = {
  heroCommand: '/src/assets/images/scene_hero_command_1798269068679.jpg',
  workforceOffice: '/src/assets/images/scene_workforce_office_1798269069040.jpg',
  ctaHorizon: '/src/assets/images/scene_cta_horizon_1798269070219.jpg',
};

export const EMPLOYEE_LIVE_FEEDS: Record<EmployeeId, Record<Lang, string[]>> = {
  support: {
    en: [
      'Matching policy window · SR-4082',
      'Drafting bilingual customer reply',
      'Routing replacement sign-off',
    ],
    ar: [
      'مطابقة شروط الضمان · SR-4082',
      'إعداد مسودة رد بالعربية والإنجليزية',
      'توجيه طلب الاستبدال للاعتماد',
    ],
  },
  sales: {
    en: [
      'Enriching inbound profile · OPP-1194',
      'Preparing discovery agenda notes',
      'Syncing stage update to CRM draft',
    ],
    ar: [
      'إثراء ملف العميل المحتمل · OPP-1194',
      'تجهيز نقاط اجتماع الاستكشاف',
      'تحديث مرحلة الفرصة في المسودة',
    ],
  },
  marketing: {
    en: [
      'Checking tone & brand guidelines',
      'Drafting AR/EN headline variants',
      'Segmenting launch audience list',
    ],
    ar: [
      'مراجعة نبرة العلامة التجارية',
      'صياغة عناوين عربية وإنجليزية',
      'تقسيم شريحة جمهور الإطلاق',
    ],
  },
  accounting: {
    en: [
      'Comparing INV-2041 vs PO-882',
      'Isolating 2-unit billing variance',
      'Holding payout for controller',
    ],
    ar: [
      'مقارنة INV-2041 مع PO-882',
      'رصد فرق الكمية (وحدتان)',
      'تعليق الصرف لمراجعة المراقب',
    ],
  },
  hr: {
    en: [
      'Structuring 30-day onboarding plan',
      'Matching role checklist requirements',
      'Preparing policy FAQ response',
    ],
    ar: [
      'إعداد خطة تهيئة 30 يوماً',
      'مطابقة متطلبات قائمة التعيين',
      'تجهيز إجابة سياسات الإجازات',
    ],
  },
  operations: {
    en: [
      'Tracking vendor handoff · WF-309',
      'Routing Legal terms review alert',
      'Logging timestamped audit trail',
    ],
    ar: [
      'متابعة اعتماد المورد · WF-309',
      'توجيه تنبيه المراجعة القانونية',
      'توثيق السجل الزمني للتدقيق',
    ],
  },
};

export const EMPLOYEES: EmployeeProfile[] = [
  {
    id: 'support',
    name: { en: 'Nadia Al-Mansoor', ar: 'نادية المنصور' },
    roleTitle: { en: 'Customer Support Specialist', ar: 'أخصائية دعم العملاء' },
    specialization: { en: 'Service & Resolution', ar: 'خدمة العملاء ومعالجة الطلبات' },
    department: { en: 'Customer', ar: 'العملاء' },
    departmentKey: 'customer',
    avatar: EMPLOYEE_AVATARS.support,
    accent: '#059669',
    shortDescription: {
      en: 'Handles incoming inquiries, resolves common account requests, tracks open tickets, and escalates complex cases with full context.',
      ar: 'تتعامل مع استفسارات العملاء، وتحل الطلبات المتكررة، وتتابع التذاكر المفتوحة، وتصعّد الحالات المعقدة بسياق متكامل.',
    },
    fullOverview: {
      en: 'Designed to operate inside your service desk or directly alongside your communication channels. She follows your approved knowledge base, drafts consistent responses, records structured ticket updates, and hands over sensitive requests to human supervisors.',
      ar: 'مصممة للعمل داخل مكتب الخدمة أو مباشرة عبر قنوات التواصل المعتمدة. تلتزم بقاعدة المعرفة الخاصة بمؤسستك، وتصوغ ردوداً متسقة، وتحدّث التذاكر تلقائياً، وتحيل الحالات الحساسة إلى المشرفين.',
    },
    responsibilities: {
      en: [
        'Triage and categorize incoming customer inquiries',
        'Answer policy, order, and account questions from approved docs',
        'Log ticket summaries and route escalations with context',
      ],
      ar: [
        'تصنيف استفسارات العملاء الواردة وترتيب أولوياتها',
        'الإجابة عن أسئلة السياسات والطلبات والحسابات وفق المستندات المعتمدة',
        'توثيق ملخصات التذاكر وتوجيه الحالات المصعّدة بكامل تفاصيلها',
      ],
    },
    channelsLabel: {
      en: ['Website Chat (Planned)', 'WhatsApp (Planned)', 'Email (Planned)'],
      ar: ['دردشة الموقع (مخطط)', 'واتساب (مخطط)', 'البريد الإلكتروني (مخطط)'],
    },
    integrationsLabel: {
      en: ['ENJAZ CRM', 'Knowledge Base', 'Ticketing Systems (Planned)'],
      ar: ['ENJAZ CRM', 'قاعدة المعرفة', 'أنظمة التذاكر (مخطط)'],
    },
    approvalNote: {
      en: 'Refunds, policy exceptions, and contract changes pause for supervisor sign-off.',
      ar: 'تتوقف عمليات الاسترداد واستثناءات السياسة وتعديلات العقود بانتظار اعتماد المشرف.',
    },
    samplePrompt: {
      en: 'Review inquiry #SR-4082, verify warranty window in policy docs, draft reply, and escalate replacement approval.',
      ar: 'راجعي الطلب رقم SR-4082، وتحققي من فترة الضمان في السياسات، وأعدّي الرد مع رفع طلب الاستبدال للاعتماد.',
    },
  },
  {
    id: 'sales',
    name: { en: 'Tariq Hassan', ar: 'طارق حسن' },
    roleTitle: { en: 'Enterprise Sales Specialist', ar: 'أخصائي مبيعات المؤسسات' },
    specialization: { en: 'Pipeline & Qualification', ar: 'إدارة الفرص وتأهيل العملاء' },
    department: { en: 'Revenue', ar: 'الإيرادات' },
    departmentKey: 'revenue',
    avatar: EMPLOYEE_AVATARS.sales,
    accent: '#D4AF37',
    shortDescription: {
      en: 'Qualifies inbound leads, prepares account briefs, updates CRM pipeline stages, and drafts structured follow-up sequences.',
      ar: 'يؤهّل العملاء المحتملين، ويجهّز ملخصات الحسابات، ويحدّث مراحل الفرص في الـ CRM، ويعدّ رسائل المتابعة.',
    },
    fullOverview: {
      en: 'Built to keep your sales pipeline accurate and responsive without slowing down account executives. He gathers inquiry details, matches prospects against your qualification criteria, proposes next-step meetings, and keeps deal records complete.',
      ar: 'مصمم للحفاظ على دقة وسرعة استجابة مسار المبيعات دون إثقال فريقك بالمهام الروتينية. يجمع تفاصيل الاستفسارات، ويقيّم ملاءمة العملاء وفق معاييرك، ويقترح الخطوة التالية، ويوثق سجلات الصفقات.',
    },
    responsibilities: {
      en: [
        'Qualify new leads based on budget, timeline, and fit',
        'Enrich opportunity records and update pipeline stages',
        'Draft personalized follow-ups and discovery briefs',
      ],
      ar: [
        'تأهيل العملاء المحتملين وفق الميزانية والجدول الزمني والملاءمة',
        'إثراء سجلات الفرص وتحديث مراحل مسار المبيعات',
        'إعداد رسائل متابعة مخصصة وملخصات لاجتماعات الاستكشاف',
      ],
    },
    channelsLabel: {
      en: ['Email (Planned)', 'WhatsApp (Planned)', 'Web Forms (Planned)'],
      ar: ['البريد الإلكتروني (مخطط)', 'واتساب (مخطط)', 'نماذج الموقع (مخطط)'],
    },
    integrationsLabel: {
      en: ['ENJAZ CRM', 'Calendar Scheduling (Planned)', 'Quoting Docs (Planned)'],
      ar: ['ENJAZ CRM', 'جدولة المواعيد (مخطط)', 'مستندات العروض (مخطط)'],
    },
    approvalNote: {
      en: 'Pricing proposals and discount terms always require manager approval prior to sending.',
      ar: 'تتطلب عروض الأسعار وشروط الخصم اعتماد المدير قبل إرسالها للعميل.',
    },
    samplePrompt: {
      en: 'Qualify inbound lead from Gulf Logistics Group, summarize fleet scope, and draft a discovery agenda for the account owner.',
      ar: 'أهّل العميل المحتمل من مجموعة الخليج اللوجستية، ولخّص نطاق احتياجه، وأعدّ جدول أعمال لاجتماع الاستكشاف.',
    },
  },
  {
    id: 'marketing',
    name: { en: 'Lina Darwish', ar: 'لينا درويش' },
    roleTitle: { en: 'Marketing Operations Specialist', ar: 'أخصائية عمليات التسويق' },
    specialization: { en: 'Campaigns & Content', ar: 'الحملات وصناعة المحتوى' },
    department: { en: 'Revenue', ar: 'الإيرادات' },
    departmentKey: 'revenue',
    avatar: EMPLOYEE_AVATARS.marketing,
    accent: '#047857',
    shortDescription: {
      en: 'Prepares campaign briefs, segments target audiences, drafts bilingual messaging variants, and compiles structured campaign reviews.',
      ar: 'تعدّ ملخصات الحملات، وتقسّم الشرائح المستهدفة، وتصوغ رسائل ثنائية اللغة، وتجهّز تقارير مراجعة الأداء.',
    },
    fullOverview: {
      en: 'Helps marketing teams launch consistent, on-brand programs faster. She translates product updates into structured campaign assets, checks tone against brand guidelines, and organizes performance summaries for leadership reviews.',
      ar: 'تساعد فرق التسويق على إطلاق حملات متناسقة ومتوافقة مع هوية العلامة التجارية بسرعة أكبر. تحوّل تحديثات المنتجات إلى أصول تسويقية جاهزة، وتراجع النبرة، وتنظم ملخصات الأداء لاجتماعات القيادة.',
    },
    responsibilities: {
      en: [
        'Draft campaign briefs and bilingual copy variations',
        'Segment contact lists from CRM attributes and tags',
        'Summarize campaign engagement into executive reports',
      ],
      ar: [
        'إعداد ملخصات الحملات وصياغة نسخ إعلانية بالعربية والإنجليزية',
        'تقسيم قوائم جهات الاتصال استناداً إلى بيانات CRM',
        'تلخيص تفاعل الحملات في تقارير جاهزة للإدارة',
      ],
    },
    channelsLabel: {
      en: ['Email Campaigns (Planned)', 'Social Channels (Planned)', 'Website (Planned)'],
      ar: ['حملات البريد (مخطط)', 'منصات التواصل (مخطط)', 'الموقع الإلكتروني (مخطط)'],
    },
    integrationsLabel: {
      en: ['ENJAZ CRM', 'Analytics Sources (Planned)', 'Content Library'],
      ar: ['ENJAZ CRM', 'مصادر التحليلات (مخطط)', 'مكتبة المحتوى'],
    },
    approvalNote: {
      en: 'External publication and audience broadcasts remain gated by marketing lead review.',
      ar: 'يبقى النشر الخارجي وإطلاق الحملات محكوماً بمراجعة واعتماد مدير التسويق.',
    },
    samplePrompt: {
      en: 'Build a Q2 launch brief for our enterprise support update with Arabic and English email subject lines.',
      ar: 'أعدّي ملخص حملة الإطلاق للربع الثاني مع اقتراح عناوين بريدية بالعربية والإنجليزية.',
    },
  },
  {
    id: 'accounting',
    name: { en: 'Omar Al-Khatib', ar: 'عمر الخطيب' },
    roleTitle: { en: 'Accounting & Billing Specialist', ar: 'أخصائي المحاسبة والفوترة' },
    specialization: { en: 'Finance & Reconciliation', ar: 'المالية والمطابقة' },
    department: { en: 'Back Office', ar: 'العمليات المساندة' },
    departmentKey: 'backoffice',
    avatar: EMPLOYEE_AVATARS.accounting,
    accent: '#181E22',
    shortDescription: {
      en: 'Organizes invoice checks, flags payment discrepancies, prepares billing reminder drafts, and compiles reconciliation summaries.',
      ar: 'ينظّم مراجعة الفواتير، ويرصد الفروقات في المدفوعات، ويعدّ مسودات تذكير السداد، ويجهّز ملخصات المطابقة.',
    },
    fullOverview: {
      en: 'Supports finance teams with repeatable document preparation and exception tracking. He compares invoice records against purchase orders, structures aging summaries, and routes discrepancies directly to accounting controllers.',
      ar: 'يدعم الفرق المالية عبر تجهيز المستندات المتكررة وتتبع الاستثناءات. يقارن الفواتير مع أوامر الشراء، ويرتّب ملخصات أعمار الديون، ويحيل الفروقات مباشرة إلى المراقب المالي.',
    },
    responsibilities: {
      en: [
        'Validate invoice line items against purchase order records',
        'Track upcoming due dates and prepare reminder drafts',
        'Compile reconciliation discrepancy notes for review',
      ],
      ar: [
        'التحقق من بنود الفواتير ومطابقتها مع أوامر الشراء',
        'متابعة تواريخ الاستحقاق وإعداد مسودات التذكير بالسداد',
        'تجميع ملاحظات الفروقات المالية لمراجعتها واعتمادها',
      ],
    },
    channelsLabel: {
      en: ['Email (Planned)', 'Finance Workspace (Planned)', 'Slack (Planned)'],
      ar: ['البريد الإلكتروني (مخطط)', 'مساحة المالية (مخطط)', 'سلاك (مخطط)'],
    },
    integrationsLabel: {
      en: ['ERP Connectors (Planned)', 'Document Storage (Planned)', 'ENJAZ Connect'],
      ar: ['روابط ERP (مخطط)', 'تخزين المستندات (مخطط)', 'ENJAZ Connect'],
    },
    approvalNote: {
      en: 'No payment release or ledger posting occurs without explicit finance authorization.',
      ar: 'لا يُنفَّذ أي صرف مالي أو ترحيل قيد محاسبي دون تفويض صريح من الإدارة المالية.',
    },
    samplePrompt: {
      en: 'Compare invoice INV-2041 against PO-882 and flag quantity or tax discrepancies for controller review.',
      ar: 'قارن الفاتورة INV-2041 بأمر الشراء PO-882 وأشِر إلى أي فروقات في الكميات أو الضريبة.',
    },
  },
  {
    id: 'hr',
    name: { en: 'Maya Haddad', ar: 'مايا حداد' },
    roleTitle: { en: 'People Operations Specialist', ar: 'أخصائية عمليات الموارد البشرية' },
    specialization: { en: 'Hiring & Onboarding', ar: 'التوظيف وتهيئة الموظفين' },
    department: { en: 'Back Office', ar: 'العمليات المساندة' },
    departmentKey: 'backoffice',
    avatar: EMPLOYEE_AVATARS.hr,
    accent: '#059669',
    shortDescription: {
      en: 'Coordinates candidate screening checklists, answers internal policy questions, and prepares structured employee onboarding plans.',
      ar: 'تنسّق قوائم فرز المرشحين، وتجيب عن استفسارات السياسات الداخلية، وتعدّ خطط تهيئة الموظفين الجدد.',
    },
    fullOverview: {
      en: 'Takes repetitive coordination off HR teams while keeping people decisions firmly human. She organizes interview schedules, maintains onboarding task checklists, and shares approved handbook guidance consistently.',
      ar: 'تخفّف أعباء التنسيق المتكرر عن فرق الموارد البشرية مع إبقاء القرارات بيد الإنسان بالكامل. تنظم جداول المقابلات، وتتابع قوائم التهيئة، وتقدّم إجابات دقيقة وفق لائحة العمل الداخلية.',
    },
    responsibilities: {
      en: [
        'Organize candidate profile summaries against role criteria',
        'Guide new hires through onboarding document checklists',
        'Answer recurring leave, benefits, and policy inquiries',
      ],
      ar: [
        'تلخيص ملفات المرشحين وفق متطلبات الوظيفة',
        'إرشاد الموظفين الجدد عبر قوائم مستندات التهيئة',
        'الإجابة عن استفسارات الإجازات والمزايا والسياسات الداخلية',
      ],
    },
    channelsLabel: {
      en: ['Internal Chat (Planned)', 'Email (Planned)', 'Employee Portal (Planned)'],
      ar: ['المحادثات الداخلية (مخطط)', 'البريد الإلكتروني (مخطط)', 'بوابة الموظفين (مخطط)'],
    },
    integrationsLabel: {
      en: ['Calendar Tools (Planned)', 'HRIS Systems (Planned)', 'Policy Knowledge Base'],
      ar: ['أدوات التقويم (مخطط)', 'أنظمة الموارد البشرية (مخطط)', 'قاعدة السياسات'],
    },
    approvalNote: {
      en: 'Hiring decisions, compensation offers, and confidential records stay under HR control.',
      ar: 'تبقى قرارات التوظيف وعروض الرواتب والسجلات السرية تحت الإشراف الكامل للموارد البشرية.',
    },
    samplePrompt: {
      en: 'Prepare a 30-day onboarding checklist for a new regional account manager joining next Monday.',
      ar: 'أعدّي خطة تهيئة لمدة 30 يوماً لمدير حسابات إقليمي ينضم إلى الفريق يوم الإثنين القادم.',
    },
  },
  {
    id: 'operations',
    name: { en: 'Karim Al-Najar', ar: 'كريم النجار' },
    roleTitle: { en: 'Operations Coordination Specialist', ar: 'أخصائي تنسيق العمليات' },
    specialization: { en: 'Workflows & Governance', ar: 'سير العمل والحوكمة' },
    department: { en: 'Customer', ar: 'العملاء' },
    departmentKey: 'customer',
    avatar: EMPLOYEE_AVATARS.operations,
    accent: '#D4AF37',
    shortDescription: {
      en: 'Monitors multi-step internal requests, routes cross-team approvals, tracks SLA bottlenecks, and keeps execution logs organized.',
      ar: 'يتابع الطلبات الداخلية متعددة الخطوات، ويوجه الموافقات بين الفرق، ويرصد التأخيرات، وينظم سجلات التنفيذ.',
    },
    fullOverview: {
      en: 'Connects departments around clear, auditable operational workflows. He watches request queues, triggers reminders when handoffs stall, compiles daily operations briefings, and records every approval step.',
      ar: 'يربط الأقسام ضمن مسارات عمل واضحة وقابلة للتدقيق. يتابع قوائم الطلبات، ويرسل التنبيهات عند تأخر الانتقال بين الفرق، ويجهّز تقارير العمليات اليومية مع توثيق كل اعتماد.',
    },
    responsibilities: {
      en: [
        'Route multi-department operational requests and approvals',
        'Flag stalled tasks and approaching SLA deadlines',
        'Generate structured shift and weekly operations digests',
      ],
      ar: [
        'توجيه الطلبات التشغيلية والموافقات بين الإدارات المختلفة',
        'التنبيه على المهام المتوقفة ومواعيد الالتزام القريبة',
        'إصدار ملخصات تشغيلية يومية وأسبوعية منظمة',
      ],
    },
    channelsLabel: {
      en: ['Slack (Planned)', 'Email (Planned)', 'Internal Workspace'],
      ar: ['سلاك (مخطط)', 'البريد الإلكتروني (مخطط)', 'مساحة العمل الداخلية'],
    },
    integrationsLabel: {
      en: ['ENJAZ Connect', 'Task Trackers (Planned)', 'Webhook APIs (Planned)'],
      ar: ['ENJAZ Connect', 'أدوات متابعة المهام (مخطط)', 'واجهات Webhook (مخطط)'],
    },
    approvalNote: {
      en: 'Cross-team workflow escalations follow your defined role hierarchy and audit rules.',
      ar: 'تتبع التصعيدات التشغيلية التسلسل الوظيفي وقواعد التدقيق المعتمدة في مؤسستك.',
    },
    samplePrompt: {
      en: 'Review delayed vendor onboarding requests and route overdue items to procurement and legal owners.',
      ar: 'راجع طلبات اعتماد الموردين المتأخرة ووجّه البنود المستحقة إلى مسؤولي المشتريات والشؤون القانونية.',
    },
  },
];

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'support',
    tabLabel: { en: 'Customer Service', ar: 'خدمة العملاء' },
    employeeId: 'support',
    taskTitle: {
      en: 'Warranty Verification & Replacement Routing',
      ar: 'التحقق من الضمان وتوجيه طلب الاستبدال',
    },
    taskSummary: {
      en: 'A customer writes asking for an urgent replacement on a commercial device delivered 11 months ago.',
      ar: 'يتواصل عميل طالباً استبدالاً عاجلاً لجهاز تجاري تم تسليمه قبل 11 شهراً.',
    },
    channel: { en: 'Customer Inquiry · Illustrative Preview', ar: 'استفسار عميل · عرض توضيحي' },
    workspaceTitle: { en: 'Service Request Console', ar: 'لوحة طلبات الخدمة' },
    workspaceType: 'ticket',
    steps: [
      {
        title: { en: 'Identify intent & extract order details', ar: 'فهم الطلب واستخراج بيانات الفاتورة' },
        detail: {
          en: 'Extracts invoice reference #INV-8812, product unit, and urgency note from the message.',
          ar: 'تستخرج رقم الفاتورة INV-8812 وطراز الجهاز وملاحظة الاستعجال من الرسالة.',
        },
        resultLabel: { en: 'Matched', ar: 'تمت المطابقة' },
      },
      {
        title: { en: 'Check warranty coverage & policy rules', ar: 'التحقق من الضمان وشروط السياسة' },
        detail: {
          en: 'Confirms 12-month standard warranty coverage remains active with 29 days left.',
          ar: 'تؤكد سريان الضمان القياسي لمدة 12 شهراً مع تبقي 29 يوماً على انتهائه.',
        },
        resultLabel: { en: 'Eligible', ar: 'مؤهل' },
      },
      {
        title: { en: 'Prepare response & request supervisor approval', ar: 'إعداد الرد وطلب اعتماد المشرف' },
        detail: {
          en: 'Drafts a polite reply and queues the replacement dispatch authorization for review.',
          ar: 'تصوغ رداً مهنياً وترفع طلب اعتماد الشحنة البديلة للمشرف المختص.',
        },
        resultLabel: { en: 'Awaiting Approval', ar: 'بانتظار الاعتماد' },
      },
      {
        title: { en: 'Log structured ticket summary', ar: 'توثيق ملخص التذكرة المنظم' },
        detail: {
          en: 'Records policy citation, customer confirmation draft, and SLA follow-up reminder.',
          ar: 'توثق مرجع السياسة ومسودة تأكيد العميل وتذكير المتابعة الزمني.',
        },
        resultLabel: { en: 'Logged', ar: 'تم التوثيق' },
      },
    ],
    completionSummary: {
      en: 'Illustrative outcome: Ready for one-click supervisor approval before dispatch and reply.',
      ar: 'النتيجة التوضيحية: جاهز لاعتماد المشرف بنقرة واحدة قبل إرسال الرد وشحن البديل.',
    },
    mockData: {
      recordCode: 'SR-4082',
      primaryLabel: { en: 'Account', ar: 'الحساب' },
      primaryValue: { en: 'Horizon Retail Group', ar: 'مجموعة هورايزون للتجزئة' },
      secondaryLabel: { en: 'Status', ar: 'الحالة' },
      secondaryValue: { en: 'Pending Manager Sign-Off', ar: 'بانتظار اعتماد المدير' },
      lines: [
        { label: { en: 'Reference', ar: 'المرجع' }, value: { en: 'INV-8812', ar: 'INV-8812' } },
        { label: { en: 'Coverage Window', ar: 'حالة الضمان' }, value: { en: 'Active (29 days remaining)', ar: 'ساري (متبقي 29 يوماً)' } },
        { label: { en: 'Assigned Owner', ar: 'المسؤول' }, value: { en: 'Service Lead Queue', ar: 'قائمة قائد فريق الخدمة' } },
      ],
      actionNote: {
        en: 'Draft reply prepared in English & Arabic. Zero outbound messages sent before review.',
        ar: 'تم إعداد مسودة الرد بالعربية والإنجليزية. لا يُرسل أي رد خارجي قبل المراجعة.',
      },
    },
  },
  {
    id: 'sales',
    tabLabel: { en: 'Sales', ar: 'المبيعات' },
    employeeId: 'sales',
    taskTitle: {
      en: 'Inbound Lead Qualification & Brief Preparation',
      ar: 'تأهيل العميل المحتمل وإعداد ملخص الفرصة',
    },
    taskSummary: {
      en: 'A regional enterprise submits a contact form requesting multi-branch workforce automation.',
      ar: 'ترسل مؤسسة إقليمية نموذج تواصل لطلب أتمتة فرق العمل عبر عدة فروع.',
    },
    channel: { en: 'CRM Pipeline · Illustrative Preview', ar: 'مسار المبيعات · عرض توضيحي' },
    workspaceTitle: { en: 'Opportunity Workspace', ar: 'مساحة إدارة الفرص' },
    workspaceType: 'pipeline',
    steps: [
      {
        title: { en: 'Parse inquiry & map company profile', ar: 'تحليل الاستفسار وتكوين ملف الشركة' },
        detail: {
          en: 'Structures branch count, requested departments, and preferred launch timeline.',
          ar: 'يرتّب عدد الفروع والإدارات المطلوبة والجدول الزمني المفضل للإطلاق.',
        },
        resultLabel: { en: 'Structured', ar: 'تم التنظيم' },
      },
      {
        title: { en: 'Evaluate against qualification rubric', ar: 'التقييم وفق معايير التأهيل' },
        detail: {
          en: 'Checks defined fit criteria and assigns priority tier for the regional sales desk.',
          ar: 'يراجع معايير الملاءمة ويقترح تصنيف الأولوية لفريق المبيعات الإقليمي.',
        },
        resultLabel: { en: 'Qualified', ar: 'مؤهّل' },
      },
      {
        title: { en: 'Create CRM opportunity & discovery brief', ar: 'إنشاء فرصة في CRM وملخص الاجتماع' },
        detail: {
          en: 'Pre-populates deal notes, key stakeholder questions, and recommended digital roles.',
          ar: 'يعبئ ملاحظات الصفقة والأسئلة المقترحة والأدوار الرقمية المناسبة.',
        },
        resultLabel: { en: 'Created', ar: 'تم الإنشاء' },
      },
      {
        title: { en: 'Queue tailored follow-up draft', ar: 'إعداد مسودة المتابعة المخصصة' },
        detail: {
          en: 'Prepares introductory email and proposed meeting slots for the account executive.',
          ar: 'يجهّز رسالة ترحيبية ومواعيد مقترحة لمراجعتها من مسؤول الحساب.',
        },
        resultLabel: { en: 'Ready', ar: 'جاهز' },
      },
    ],
    completionSummary: {
      en: 'Illustrative outcome: Structured deal record and discovery brief ready for the account executive.',
      ar: 'النتيجة التوضيحية: سجل فرصة منظم وملخص استكشاف جاهز لمسؤول الحساب.',
    },
    mockData: {
      recordCode: 'OPP-1194',
      primaryLabel: { en: 'Prospect', ar: 'العميل المحتمل' },
      primaryValue: { en: 'Sample Regional Logistics Co.', ar: 'شركة لوجستية إقليمية (نموذج)' },
      secondaryLabel: { en: 'Pipeline Stage', ar: 'المرحلة' },
      secondaryValue: { en: 'Discovery Scheduled', ar: 'اجتماع الاستكشاف' },
      lines: [
        { label: { en: 'Requested Scope', ar: 'النطاق المطلوب' }, value: { en: 'Support + Sales + Operations', ar: 'الدعم + المبيعات + العمليات' } },
        { label: { en: 'Target Timeline', ar: 'الجدول الزمني' }, value: { en: 'Next Quarter Rollout', ar: 'الإطلاق الربع القادم' } },
        { label: { en: 'Next Action', ar: 'الإجراء التالي' }, value: { en: 'Account Executive Review', ar: 'مراجعة مسؤول الحساب' } },
      ],
      actionNote: {
        en: 'No pricing or discount commitments generated without manual sales manager input.',
        ar: 'لا تصدر أي التزامات سعرية أو خصومات دون إدخال واعتماد مدير المبيعات.',
      },
    },
  },
  {
    id: 'marketing',
    tabLabel: { en: 'Marketing', ar: 'التسويق' },
    employeeId: 'marketing',
    taskTitle: {
      en: 'Bilingual Product Launch Campaign Brief',
      ar: 'ملخص حملة إطلاق منتج ثنائية اللغة',
    },
    taskSummary: {
      en: 'Marketing requests a structured launch brief announcing a new customer onboarding workflow.',
      ar: 'يطلب فريق التسويق إعداد ملخص حملة منظم للإعلان عن مسار تهيئة عملاء جديد.',
    },
    channel: { en: 'Campaign Workspace · Illustrative Preview', ar: 'مساحة الحملات · عرض توضيحي' },
    workspaceTitle: { en: 'Campaign Builder Brief', ar: 'ملخص إعداد الحملة' },
    workspaceType: 'campaign',
    steps: [
      {
        title: { en: 'Align messaging with product release notes', ar: 'مواءمة الرسائل مع ملاحظات الإصدار' },
        detail: {
          en: 'Extracts approved customer benefits and removes unverified technical claims.',
          ar: 'تستخلص المزايا المعتمدة للعملاء وتستبعد أي ادعاءات غير موثقة.',
        },
        resultLabel: { en: 'Aligned', ar: 'متوافق' },
      },
      {
        title: { en: 'Draft English & Arabic copy variants', ar: 'صياغة نسخ عربية وإنجليزية' },
        detail: {
          en: 'Produces matched headline, subject line, and short call-to-action pairs.',
          ar: 'تنتج عناوين ورسائل قصيرة ودعوات إجراء متوازنة باللغتين.',
        },
        resultLabel: { en: 'Drafted', ar: 'تمت الصياغة' },
      },
      {
        title: { en: 'Recommend CRM audience segment', ar: 'اقتراح شريحة الجمهور من CRM' },
        detail: {
          en: 'Filters active accounts matching product eligibility and language preference.',
          ar: 'تقترح تصفية الحسابات النشطة حسب الملاءمة وتفضيل اللغة.',
        },
        resultLabel: { en: 'Segmented', ar: 'تم التقسيم' },
      },
      {
        title: { en: 'Submit package for brand review', ar: 'رفع الحزمة لمراجعة الهوية' },
        detail: {
          en: 'Packages timeline, copy deck, and review checklist for leadership approval.',
          ar: 'ترتب الجدول الزمني والنصوص وقائمة التحقق لاعتماد القيادة.',
        },
        resultLabel: { en: 'In Review', ar: 'قيد المراجعة' },
      },
    ],
    completionSummary: {
      en: 'Illustrative outcome: Bilingual campaign pack prepared and waiting for marketing lead approval.',
      ar: 'النتيجة التوضيحية: حزمة الحملة ثنائية اللغة جاهزة بانتظار اعتماد مدير التسويق.',
    },
    mockData: {
      recordCode: 'CMP-047',
      primaryLabel: { en: 'Campaign', ar: 'الحملة' },
      primaryValue: { en: 'Onboarding Update Announcement', ar: 'إعلان تحديث تهيئة العملاء' },
      secondaryLabel: { en: 'Governance', ar: 'الحوكمة' },
      secondaryValue: { en: 'Brand Lead Review Required', ar: 'مطلوب مراجعة مدير العلامة' },
      lines: [
        { label: { en: 'Languages', ar: 'اللغات' }, value: { en: 'Arabic (RTL) & English (LTR)', ar: 'العربية (RTL) والإنجليزية (LTR)' } },
        { label: { en: 'Channels Drafted', ar: 'القنوات المعدة' }, value: { en: 'Email + Landing Banner', ar: 'البريد + شريط الصفحة الرئيسية' } },
        { label: { en: 'Checklist', ar: 'قائمة التحقق' }, value: { en: '4 of 4 items ready', ar: '4 من 4 عناصر جاهزة' } },
      ],
      actionNote: {
        en: 'Audience scheduling remains paused until approved by the marketing team.',
        ar: 'تظل جدولة الإرسال متوقفة حتى اعتماد فريق التسويق.',
      },
    },
  },
  {
    id: 'accounting',
    tabLabel: { en: 'Accounting', ar: 'المحاسبة' },
    employeeId: 'accounting',
    taskTitle: {
      en: 'Invoice & Purchase Order Discrepancy Check',
      ar: 'مطابقة الفاتورة مع أمر الشراء ورصد الفروقات',
    },
    taskSummary: {
      en: 'A supplier invoice arrives with a unit quantity difference compared to the approved purchase order.',
      ar: 'تصل فاتورة مورد تتضمن اختلافاً في الكمية مقارنةً بأمر الشراء المعتمد.',
    },
    channel: { en: 'Finance Review · Illustrative Preview', ar: 'مراجعة مالية · عرض توضيحي' },
    workspaceTitle: { en: 'Reconciliation Summary', ar: 'ملخص المطابقة المالية' },
    workspaceType: 'invoice',
    steps: [
      {
        title: { en: 'Extract invoice lines & totals', ar: 'استخراج بنود وإجماليات الفاتورة' },
        detail: {
          en: 'Reads vendor reference, line quantities, unit rates, and tax summary fields.',
          ar: 'يقرأ مرجع المورد والكميات وأسعار الوحدات وملخص الضريبة.',
        },
        resultLabel: { en: 'Extracted', ar: 'تم الاستخراج' },
      },
      {
        title: { en: 'Cross-check approved PO-882', ar: 'المطابقة مع أمر الشراء PO-882' },
        detail: {
          en: 'Detects 12 billed units versus 10 approved units on line item 02.',
          ar: 'يرصد 12 وحدة مفوترة مقابل 10 وحدات معتمدة في البند رقم 02.',
        },
        resultLabel: { en: 'Variance Found', ar: 'رصد فرق' },
      },
      {
        title: { en: 'Hold payment progression', ar: 'إيقاف تقدم عملية الصرف' },
        detail: {
          en: 'Places record on verification hold and attaches discrepancy comparison table.',
          ar: 'يضع السجل قيد التحقق ويرفق جدول مقارنة الفروقات.',
        },
        resultLabel: { en: 'On Hold', ar: 'معلّق للمراجعة' },
      },
      {
        title: { en: 'Prepare supplier clarification draft', ar: 'إعداد مسودة استيضاح للمورد' },
        detail: {
          en: 'Drafts concise variance inquiry for the finance controller to inspect and send.',
          ar: 'يعدّ رسالة استيضاح مختصرة ليراجعها المراقب المالي قبل إرسالها.',
        },
        resultLabel: { en: 'Draft Ready', ar: 'المسودة جاهزة' },
      },
    ],
    completionSummary: {
      en: 'Illustrative outcome: Discrepancy isolated early; zero payment actions triggered automatically.',
      ar: 'النتيجة التوضيحية: رصد الفرق مبكراً دون تنفيذ أي عملية صرف تلقائية.',
    },
    mockData: {
      recordCode: 'INV-2041',
      primaryLabel: { en: 'Matched Document', ar: 'المستند المطابق' },
      primaryValue: { en: 'Purchase Order PO-882', ar: 'أمر الشراء PO-882' },
      secondaryLabel: { en: 'Control State', ar: 'حالة الرقابة' },
      secondaryValue: { en: 'Held for Controller Review', ar: 'موقوف لمراجعة المراقب' },
      lines: [
        { label: { en: 'Billed Quantity', ar: 'الكمية المفوترة' }, value: { en: '12 units', ar: '12 وحدة' } },
        { label: { en: 'Approved PO Quantity', ar: 'الكمية المعتمدة' }, value: { en: '10 units', ar: '10 وحدات' } },
        { label: { en: 'Exception Owner', ar: 'مسؤول الاستثناء' }, value: { en: 'Accounts Payable Lead', ar: 'رئيس الحسابات الدائنة' } },
      ],
      actionNote: {
        en: 'All financial approvals and ERP postings remain strictly under human authority.',
        ar: 'تبقى جميع الموافقات المالية والترحيلات المحاسبية تحت سلطة الفريق البشري.',
      },
    },
  },
  {
    id: 'operations',
    tabLabel: { en: 'Operations', ar: 'العمليات' },
    employeeId: 'operations',
    taskTitle: {
      en: 'Cross-Department Vendor Onboarding Coordination',
      ar: 'تنسيق اعتماد مورد جديد بين الإدارات',
    },
    taskSummary: {
      en: 'A new supplier packet awaits sequential reviews from Procurement, Finance, and Legal teams.',
      ar: 'ملف مورد جديد ينتظر مراجعات متتالية من فرق المشتريات والمالية والشؤون القانونية.',
    },
    channel: { en: 'Workflow Orchestration · Illustrative Preview', ar: 'تنسيق سير العمل · عرض توضيحي' },
    workspaceTitle: { en: 'Approval Workflow Board', ar: 'لوحة مسار الاعتمادات' },
    workspaceType: 'workflow',
    steps: [
      {
        title: { en: 'Verify required checklist documents', ar: 'التحقق من اكتمال مستندات الملف' },
        detail: {
          en: 'Confirms tax certificate, commercial registration, and banking letter are attached.',
          ar: 'يتحقق من إرفاق الشهادة الضريبية والسجل التجاري والخطاب البنكي.',
        },
        resultLabel: { en: 'Complete', ar: 'مكتمل' },
      },
      {
        title: { en: 'Route parallel department reviews', ar: 'توجيه المراجعات بين الإدارات' },
        detail: {
          en: 'Assigns structured checklists to Procurement and Legal with clear due windows.',
          ar: 'يوزع قوائم التحقق على المشتريات والشؤون القانونية بمواعيد واضحة.',
        },
        resultLabel: { en: 'Assigned', ar: 'تم التعيين' },
      },
      {
        title: { en: 'Escalate overdue handoff step', ar: 'التنبيه عند تأخر أحد الأطراف' },
        detail: {
          en: 'Flags pending Legal review approaching target response window.',
          ar: 'يرسل تنبيهاً عن اقتراب موعد استحقاق المراجعة القانونية.',
        },
        resultLabel: { en: 'Escalated', ar: 'تم التنبيه' },
      },
      {
        title: { en: 'Publish auditable completion log', ar: 'توثيق سجل الاعتماد القابل للتدقيق' },
        detail: {
          en: 'Records timestamps, reviewer sign-offs, and final activation status.',
          ar: 'يوثق التوقيتات وتواقيع المراجعين وحالة التفعيل النهائية.',
        },
        resultLabel: { en: 'Audited', ar: 'موثّق' },
      },
    ],
    completionSummary: {
      en: 'Illustrative outcome: Clear accountability across departments with complete decision traceability.',
      ar: 'النتيجة التوضيحية: وضوح كامل في المسؤوليات مع إمكانية تتبع كل قرار.',
    },
    mockData: {
      recordCode: 'WF-309',
      primaryLabel: { en: 'Workflow', ar: 'مسار العمل' },
      primaryValue: { en: 'Vendor Onboarding Checklist', ar: 'قائمة اعتماد مورد جديد' },
      secondaryLabel: { en: 'Progress', ar: 'التقدم' },
      secondaryValue: { en: 'Stage 2 of 3 Active', ar: 'المرحلة 2 من 3' },
      lines: [
        { label: { en: 'Procurement Review', ar: 'مراجعة المشتريات' }, value: { en: 'Approved', ar: 'معتمد' } },
        { label: { en: 'Legal Terms Check', ar: 'المراجعة القانونية' }, value: { en: 'In Progress', ar: 'قيد المراجعة' } },
        { label: { en: 'Finance Activation', ar: 'تفعيل المالية' }, value: { en: 'Queued Next', ar: 'الخطوة التالية' } },
      ],
      actionNote: {
        en: 'Every transition generates a timestamped log visible to authorized operations leads.',
        ar: 'كل انتقال بين المراحل يسجّل توقيتاً واضحاً يظهر للمسؤولين المصرح لهم.',
      },
    },
  },
];

export const PLATFORM_PRODUCTS = [
  {
    id: 'crm',
    index: '01',
    accent: '#059669',
    title: { en: 'ENJAZ CRM', ar: 'ENJAZ CRM' },
    tagline: {
      en: 'Customer & business relationship management system.',
      ar: 'نظام إدارة علاقات العملاء والأعمال.',
    },
    description: {
      en: 'Manage leads, accounts, pipelines, service cases, and business activities—with digital employees operating inside the same record.',
      ar: 'أدر العملاء المحتملين والحسابات ومسار المبيعات وطلبات الخدمة والأنشطة في سجل موحّد واحد.',
    },
    capabilities: {
      en: [
        'Leads, contacts & accounts',
        'Opportunities & sales pipeline',
        'Service cases & activities',
        'Native AI teammates inside CRM',
      ],
      ar: [
        'العملاء المحتملون وجهات الاتصال والحسابات',
        'الفرص التجارية ومسار المبيعات',
        'طلبات الخدمة وتوثيق الأنشطة',
        'موظفون رقميون مدمجون داخل CRM',
      ],
    },
  },
  {
    id: 'digital-employees',
    index: '02',
    accent: '#181E22',
    title: { en: 'ENJAZ Digital Employees', ar: 'ENJAZ Digital Employees' },
    tagline: {
      en: 'The specialized digital employees marketplace.',
      ar: 'سوق الموظفين الرقميين.',
    },
    description: {
      en: 'Browse ready-to-configure AI roles across support, sales, marketing, finance, HR, and operations under your supervision.',
      ar: 'تصفّح أدواراً رقمية متخصصة وجاهزة للتهيئة في الدعم والمبيعات والتسويق والمالية والموارد البشرية والعمليات.',
    },
    capabilities: {
      en: [
        'Ready-made specialized roles',
        'Guided deployment per department',
        'Team rosters & supervision',
        'Task execution & review',
      ],
      ar: [
        'موظفون رقميون متخصصون وجاهزون',
        'تهيئة سريعة حسب القسم والسياسة',
        'إشراف مركزي على الفرق الرقمية',
        'تنفيذ المهام ومراجعة المخرجات',
      ],
    },
  },
  {
    id: 'ai-agents',
    index: '03',
    accent: '#B8860B',
    title: { en: 'ENJAZ AI Agents', ar: 'ENJAZ AI Agents' },
    tagline: {
      en: 'Autonomous, policy-governed AI agents platform.',
      ar: 'منصة الوكلاء الذكيين.',
    },
    description: {
      en: 'Build and govern goal-driven AI agents trained on your approved knowledge sources, scoped tools, and approval checkpoints.',
      ar: 'ابنِ وأدر وكلاء ذكيين مدرّبين على مصادر معرفتك المعتمدة مع صلاحيات واضحة ونقاط اعتماد بشري.',
    },
    capabilities: {
      en: [
        'Custom agent creation',
        'Knowledge & policy grounding',
        'Scoped tools & permissions',
        'Human approval checkpoints',
      ],
      ar: [
        'بناء وكلاء ذكيين مخصصين لأعمالك',
        'الاعتماد على سياساتك ومصادر معرفتك',
        'أدوات محددة النطاق وصلاحيات دقيقة',
        'اعتماد بشري للقرارات الحساسة',
      ],
    },
  },
  {
    id: 'automation',
    index: '04',
    accent: '#0F766E',
    title: { en: 'ENJAZ Automation & Integrations', ar: 'ENJAZ Automation & Integrations' },
    tagline: {
      en: 'Workflow automation & systems connectivity platform.',
      ar: 'منصة الأتمتة والتكاملات.',
    },
    description: {
      en: 'Connect messaging channels, AI models, business apps, and APIs into auditable multi-step automated workflows.',
      ar: 'اربط قنوات التواصل ونماذج الذكاء الاصطناعي وتطبيقات الأعمال ضمن مسارات أتمتة موثّقة وقابلة للتدقيق.',
    },
    capabilities: {
      en: [
        'Application & API integrations',
        'Multi-channel event triggers',
        'Cross-team workflow orchestration',
        'Timestamped audit logs',
      ],
      ar: [
        'ربط التطبيقات وواجهات API',
        'مشغّلات ذكية عبر القنوات المختلفة',
        'أتمتة العمليات بين الإدارات',
        'سجلات زمنية موثّقة للتدقيق',
      ],
    },
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: {
      en: 'Choose Your Digital Employee',
      ar: 'اختر موظفك الرقمي',
    },
    description: {
      en: 'Start with a ready-made specialist from the marketplace or shape a tailored role inside ENJAZ Agent Studio using your own operating rules.',
      ar: 'ابدأ بموظف متخصص جاهز من السوق الرقمي أو خصّص دوراً جديداً عبر Agent Studio وفق قواعد وسياسات عملك.',
    },
    highlight: {
      en: 'Works with or without ENJAZ CRM',
      ar: 'يعمل مع ENJAZ CRM أو بشكل مستقل',
    },
  },
  {
    step: '02',
    title: {
      en: 'Connect Your Business Tools and Channels',
      ar: 'اربط أدواتك وقنوات التواصل',
    },
    description: {
      en: 'Link approved knowledge documents, customer records, messaging channels, and external systems with explicit permission boundaries.',
      ar: 'اربط المستندات المعتمدة وسجلات العملاء وقنوات المراسلة والأنظمة الخارجية ضمن حدود صلاحيات واضحة ومضبوطة.',
    },
    highlight: {
      en: 'Scoped access & approval rules',
      ar: 'صلاحيات محددة وقواعد اعتماد مسبقة',
    },
  },
  {
    step: '03',
    title: {
      en: 'Deploy, Monitor, and Scale',
      ar: 'أطلق وراقب وتوسّع',
    },
    description: {
      en: 'Launch in supervised mode, inspect execution logs and handoffs, refine instructions, and expand your workforce department by department.',
      ar: 'ابدأ بوضع الإشراف المباشر، وراجع سجلات التنفيذ والتصعيدات، وحسّن الأداء، ثم توسّع عبر الإدارات بثقة.',
    },
    highlight: {
      en: 'Full visibility & audit traceability',
      ar: 'رؤية شاملة وقابلية كاملة للتتبع',
    },
  },
];

export const CHANNELS_LIST = [
  {
    id: 'whatsapp',
    name: { en: 'WhatsApp Business', ar: 'واتساب للأعمال' },
    status: 'planned' as const,
    summary: {
      en: 'Direct customer messaging, inquiry routing, and guided updates through approved business templates.',
      ar: 'محادثات مباشرة مع العملاء وتوجيه الاستفسارات وإرسال التحديثات وفق القوالب المعتمدة.',
    },
  },
  {
    id: 'web',
    name: { en: 'Website Chat', ar: 'دردشة الموقع الإلكتروني' },
    status: 'demo' as const,
    summary: {
      en: 'Embedded visitor concierge capable of qualifying inquiries and logging structured service requests.',
      ar: 'مساعد مدمج في الموقع لاستقبال الزوار وتأهيل الطلبات وتوثيق استفسارات الخدمة.',
    },
  },
  {
    id: 'email',
    name: { en: 'Business Email', ar: 'البريد الإلكتروني للأعمال' },
    status: 'planned' as const,
    summary: {
      en: 'Inbox triage, policy-aligned draft replies, and structured ticket or lead extraction.',
      ar: 'فرز الرسائل الواردة وإعداد مسودات ردود متوافقة مع السياسات واستخراج بيانات التذاكر والعملاء.',
    },
  },
  {
    id: 'slack',
    name: { en: 'Slack', ar: 'سلاك (Slack)' },
    status: 'planned' as const,
    summary: {
      en: 'Internal task escalations, supervisor approval prompts, and daily operations summaries.',
      ar: 'تصعيد المهام الداخلية وطلبات موافقة المشرفين وإرسال ملخصات العمليات اليومية.',
    },
  },
  {
    id: 'teams',
    name: { en: 'Microsoft Teams', ar: 'مايكروسوفت تيمز' },
    status: 'planned' as const,
    summary: {
      en: 'Enterprise collaboration routing, policy Q&A, and cross-department workflow notifications.',
      ar: 'توجيه التعاون المؤسسي والإجابة عن السياسات الداخلية وإشعارات مسارات العمل.',
    },
  },
  {
    id: 'api',
    name: { en: 'Custom Webhooks & API', ar: 'واجهات API و Webhooks' },
    status: 'demo' as const,
    summary: {
      en: 'Architecture ready to connect internal portals, mobile apps, and custom enterprise backends.',
      ar: 'بنية مهيأة للربط مع البوابات الداخلية وتطبيقات الجوال وأنظمة المؤسسة الخاصة.',
    },
  },
];

export const ECOSYSTEM_CATEGORIES = [
  {
    id: 'crm',
    label: { en: 'CRM & Records', ar: 'إدارة العملاء والسجلات' },
    detail: {
      en: 'Bi-directional record sync concept for leads, contacts, opportunities, and service tickets.',
      ar: 'مزامنة ثنائية الاتجاه للعملاء المحتملين وجهات الاتصال والفرص وطلبات الخدمة.',
    },
    examples: { en: 'ENJAZ CRM · Planned External CRMs', ar: 'ENJAZ CRM · أنظمة CRM خارجية (مخطط)' },
  },
  {
    id: 'messaging',
    label: { en: 'Messaging Channels', ar: 'قنوات المراسلة' },
    detail: {
      en: 'Unified inbox routing with human takeover controls and template compliance checks.',
      ar: 'توجيه موحّد لصندوق الرسائل مع إمكانية التدخل البشري الفوري وضبط القوالب.',
    },
    examples: { en: 'WhatsApp · Web Chat · Slack · Teams (Planned)', ar: 'واتساب · الويب · سلاك · تيمز (مخطط)' },
  },
  {
    id: 'email',
    label: { en: 'Email & Calendar', ar: 'البريد والتقويم' },
    detail: {
      en: 'Drafting support, meeting slot preparation, and structured correspondence logging.',
      ar: 'إعداد المسودات وتنسيق المواعيد المقترحة وتوثيق المراسلات المنظمة.',
    },
    examples: { en: 'Enterprise Mail & Calendar Connectors (Planned)', ar: 'موصلات البريد والتقويم المؤسسي (مخطط)' },
  },
  {
    id: 'erp',
    label: { en: 'Finance & ERP', ar: 'المالية وتخطيط الموارد' },
    detail: {
      en: 'Document validation, purchase-order comparisons, and read-first reconciliation workflows.',
      ar: 'التحقق من المستندات ومطابقة أوامر الشراء ومسارات المراجعة المالية المحكومة.',
    },
    examples: { en: 'ERP & Accounting Adapters (Planned)', ar: 'موصلات ERP والمحاسبة (مخطط)' },
  },
  {
    id: 'knowledge',
    label: { en: 'Docs & Knowledge', ar: 'المستندات والمعرفة' },
    detail: {
      en: 'Grounded answers derived strictly from approved SOPs, policy handbooks, and product catalogs.',
      ar: 'إجابات مستندة حصرياً إلى إجراءات العمل المعتمدة واللوائح وكتالوجات المنتجات.',
    },
    examples: { en: 'Internal Docs · Knowledge Library', ar: 'المستندات الداخلية · مكتبة المعرفة' },
  },
  {
    id: 'webhooks',
    label: { en: 'Custom APIs', ar: 'واجهات برمجية مخصصة' },
    detail: {
      en: 'Connect proprietary databases and operational tools using scoped tokens and approval gates.',
      ar: 'ربط قواعد البيانات والأدوات التشغيلية الخاصة عبر مفاتيح محددة النطاق وبوابات اعتماد.',
    },
    examples: { en: 'REST Endpoints · Event Webhooks', ar: 'نقاط REST · أحداث Webhooks' },
  },
];

export const INDUSTRIES = [
  {
    id: 'healthcare',
    title: { en: 'Healthcare', ar: 'الرعاية الصحية' },
    summary: {
      en: 'Administrative coordination for patient inquiries, appointment scheduling workflows, and internal staff policy support—designed to keep clinical decisions strictly with professionals.',
      ar: 'تنسيق إداري لاستفسارات المراجعين ومواعيد الحجز ودعم سياسات الكادر، مع بقاء جميع القرارات السريرية بيد المختصين.',
    },
    roles: {
      en: ['Support Specialist', 'Operations Coordinator'],
      ar: ['أخصائية الدعم', 'منسق العمليات'],
    },
  },
  {
    id: 'retail',
    title: { en: 'Retail & E-commerce', ar: 'التجزئة والتجارة الإلكترونية' },
    summary: {
      en: 'Manage order-status inquiries, warranty checks, returns triage, bilingual campaign briefs, and structured product questions across sales and support.',
      ar: 'إدارة استفسارات حالة الطلبات والتحقق من الضمان وفرز المرتجعات وإعداد الحملات التسويقية ثنائية اللغة.',
    },
    roles: {
      en: ['Customer Support', 'Marketing Specialist'],
      ar: ['دعم العملاء', 'أخصائية التسويق'],
    },
  },
  {
    id: 'hospitality',
    title: { en: 'Restaurants & Hospitality', ar: 'المطاعم والضيافة' },
    summary: {
      en: 'Handle reservation inquiries, event group requests, guest feedback categorization, vendor follow-ups, and shift coordination summaries.',
      ar: 'التعامل مع طلبات الحجز والفعاليات وتصنيف ملاحظات الضيوف ومتابعة الموردين وملخصات تنسيق الورديات.',
    },
    roles: {
      en: ['Guest Support', 'Procurement & Ops'],
      ar: ['دعم الضيوف', 'المشتريات والعمليات'],
    },
  },
  {
    id: 'manufacturing',
    title: { en: 'Manufacturing', ar: 'التصنيع والصناعة' },
    summary: {
      en: 'Organize distributor quotes, purchase-order discrepancy reviews, supplier onboarding packets, and cross-plant escalation tracking.',
      ar: 'تنظيم عروض الموزعين ومطابقة أوامر الشراء وملفات اعتماد الموردين وتتبع التصعيدات التشغيلية بين المصانع.',
    },
    roles: {
      en: ['Sales Specialist', 'Accounting & Ops'],
      ar: ['أخصائي المبيعات', 'المحاسبة والعمليات'],
    },
  },
  {
    id: 'services',
    title: { en: 'Professional Services', ar: 'الخدمات المهنية' },
    summary: {
      en: 'Qualify client consultations, assemble discovery briefs, manage contract review checklists, and coordinate billing reminder drafts.',
      ar: 'تأهيل طلبات الاستشارة وتجهيز ملخصات الاجتماعات ومتابعة قوائم مراجعة العقود وإعداد مسودات تذكير الفوترة.',
    },
    roles: {
      en: ['Sales Specialist', 'People & Finance Ops'],
      ar: ['أخصائي المبيعات', 'الموارد البشرية والمالية'],
    },
  },
  {
    id: 'general',
    title: { en: 'General Business', ar: 'الأعمال المتنوعة' },
    summary: {
      en: 'Deploy a cross-functional starting team—support, sales qualification, and internal coordination—with clear human oversight from day one.',
      ar: 'ابدأ بفريق رقمي متعدد المهام يغطي الدعم وتأهيل المبيعات والتنسيق الداخلي مع إشراف بشري واضح من اليوم الأول.',
    },
    roles: {
      en: ['Workforce Starter Mix'],
      ar: ['باقة الانطلاق الرقمية'],
    },
  },
];

export const GOVERNANCE_PILLARS = [
  {
    id: 'rbac',
    title: { en: 'Role-Based Permissions', ar: 'صلاحيات مبنية على الأدوار' },
    description: {
      en: 'Define exactly which records, knowledge bases, and actions each digital employee can access or propose.',
      ar: 'حدد بدقة السجلات ومصادر المعرفة والإجراءات التي يحق لكل موظف رقمي الوصول إليها أو اقتراحها.',
    },
  },
  {
    id: 'access',
    title: { en: 'Controlled Access Boundaries', ar: 'حدود وصول مضبوطة' },
    description: {
      en: 'Separate read permissions from write permissions so sensitive customer and finance fields stay protected.',
      ar: 'افصل صلاحيات القراءة عن صلاحيات التعديل لضمان حماية بيانات العملاء والحقول المالية الحساسة.',
    },
  },
  {
    id: 'approvals',
    title: { en: 'Human Approval Workflows', ar: 'مسارات اعتماد بشري' },
    description: {
      en: 'Route refunds, discounts, policy exceptions, and external sends through designated human reviewers.',
      ar: 'وجّه عمليات الاسترداد والخصومات والاستثناءات والرسائل الخارجية عبر مراجعين بشريين معتمدين.',
    },
  },
  {
    id: 'monitoring',
    title: { en: 'Execution Monitoring', ar: 'مراقبة التنفيذ المباشر' },
    description: {
      en: 'Inspect active runs, escalation queues, and paused actions across departments from a single supervisory view.',
      ar: 'راجع المهام الجارية وقوائم التصعيد والإجراءات المعلقة عبر جميع الإدارات من شاشة إشراف موحدة.',
    },
  },
  {
    id: 'logs',
    title: { en: 'Activity & Audit Logs', ar: 'سجلات النشاط والتدقيق' },
    description: {
      en: 'Maintain chronological records of prompts, referenced policy sources, proposed edits, and reviewer decisions.',
      ar: 'احتفظ بسجلات زمنية واضحة للطلبات والمراجع المستخدمة والتعديلات المقترحة وقرارات المراجعين.',
    },
  },
  {
    id: 'data',
    title: { en: 'Data Protection & Secure Integrations', ar: 'حماية البيانات والربط الآمن' },
    description: {
      en: 'Built on least-privilege connector architecture with explicit data scoping and transparent security reviews before deployment.',
      ar: 'مبنية وفق مبدأ أقل صلاحية لازمة مع تحديد واضح لنطاق البيانات ومراجعات أمان شفافة قبل النشر.',
    },
  },
];

export const FAQ_ITEMS = [
  {
    q: { en: 'What is ENJAZ FORCE?', ar: 'ما هي منصة ENJAZ FORCE؟' },
    a: {
      en: 'ENJAZ FORCE is an enterprise AI Digital Workforce platform. It brings together a marketplace of ready-to-deploy digital employees, an Agent Studio for building custom roles, an optional enterprise CRM, and a connectivity layer for business channels and workflows.',
      ar: 'ENJAZ FORCE هي منصة مؤسسية للقوى العاملة الرقمية بالذكاء الاصطناعي. تجمع بين سوق للموظفين الرقميين الجاهزين، واستوديو Agent Studio لبناء الأدوار المخصصة، ونظام CRM اختياري، وطبقة ربط وتنسيق مع قنوات الأعمال وسير العمل.',
    },
  },
  {
    q: { en: 'What are AI digital employees?', ar: 'ما المقصود بالموظفين الرقميين؟' },
    a: {
      en: 'Unlike simple single-turn chatbots, digital employees are role-specific AI teammates designed around real business responsibilities—such as qualifying leads, checking policy eligibility, preparing reconciliation briefs, or routing internal approvals—within controlled permissions.',
      ar: 'على عكس روبوتات الدردشة البسيطة، يُعد الموظف الرقمي زميل عمل ذكياً متخصصاً في دور محدد مثل تأهيل العملاء، أو التحقق من السياسات، أو إعداد ملخصات المطابقة، أو توجيه الاعتمادات الداخلية ضمن صلاحيات مضبوطة.',
    },
  },
  {
    q: { en: 'Do I need ENJAZ CRM to use digital employees?', ar: 'هل أحتاج إلى ENJAZ CRM لاستخدام الموظفين الرقميين؟' },
    a: {
      en: 'No. Digital employees are designed to operate either inside ENJAZ CRM or independently alongside your existing business tools and communication channels.',
      ar: 'لا. صُمم الموظفون الرقميون للعمل سواء داخل ENJAZ CRM أو بشكل مستقل بالتكامل مع أدوات عملك وقنوات التواصل الحالية.',
    },
  },
  {
    q: { en: 'Can I create custom digital employees?', ar: 'هل يمكنني إنشاء موظفين رقميين مخصصين؟' },
    a: {
      en: 'Yes. ENJAZ Agent Studio lets teams define custom roles using tailored instructions, approved knowledge sources, scoped tools, approval requirements, and sandbox testing before deployment.',
      ar: 'نعم. يتيح لك ENJAZ Agent Studio تصميم أدوار مخصصة عبر تعليمات دقيقة، ومصادر معرفة معتمدة، وأدوات محددة النطاق، وقواعد اعتماد، مع إمكانية الاختبار قبل الإطلاق.',
    },
  },
  {
    q: { en: 'Can digital employees work through WhatsApp?', ar: 'هل يمكن للموظفين الرقميين العمل عبر واتساب؟' },
    a: {
      en: 'WhatsApp Business channel connectivity is planned as part of the ENJAZ Connect layer so teams can route inquiries and send approved updates. Because this site is an interactive showcase, live WhatsApp messaging is clearly labeled as planned rather than currently connected.',
      ar: 'الربط مع واتساب للأعمال مدرج ضمن طبقة ENJAZ Connect لتوجيه الاستفسارات وإرسال التحديثات المعتمدة. ونظراً لأن هذه الصفحة عرض تفاعلي، فإننا نوضح بدقة أن الربط المباشر مع واتساب قيد التخطيط وليس متصلاً حالياً.',
    },
  },
  {
    q: { en: 'How do integrations work?', ar: 'كيف تعمل التكاملات مع الأنظمة الخارجية؟' },
    a: {
      en: 'ENJAZ Connect bridges digital employees to approved business systems, messaging channels, and webhook endpoints using scoped credentials, structured triggers, and human approval checkpoints for sensitive actions.',
      ar: 'تربط طبقة ENJAZ Connect الموظفين الرقميين بالأنظمة المعتمدة وقنوات المراسلة ونقاط Webhooks باستخدام صلاحيات محددة النطاق، ومشغلات منظمة، ونقاط مراجعة بشرية قبل الإجراءات الحساسة.',
    },
  },
  {
    q: { en: 'How does ENJAZ control AI employee permissions?', ar: 'كيف تضبط ENJAZ صلاحيات الموظفين الرقميين؟' },
    a: {
      en: 'Every role is governed by role-based permissions, separated read/write boundaries, human-in-the-loop approval steps for high-impact actions, and activity logs tracking what information was used and who approved each decision.',
      ar: 'يخضع كل دور لصلاحيات واضحة مبنية على الأدوار، وفصل بين صلاحيات القراءة والتعديل، ومسارات اعتماد بشري للقرارات المؤثرة، مع سجلات نشاط توثق المراجع المستخدمة ومن اعتمد كل إجراء.',
    },
  },
];

export const PRICING_TIERS = [
  {
    id: 'pilot',
    name: { en: 'Pilot Team', ar: 'فريق التجربة' },
    priceNote: { en: 'Custom early-access scoping', ar: 'نطاق مخصص للوصول المبكر' },
    description: {
      en: 'For businesses validating their first digital employees in a supervised workflow.',
      ar: 'للشركات التي تختبر أول موظفيها الرقميين ضمن مسار عمل خاضع للإشراف.',
    },
    features: {
      en: ['Up to 2 specialized digital employees', 'Sandbox walkthrough & prompt governance', 'Human approval workflows', 'Onboarding guidance'],
      ar: ['حتى موظفين رقميين متخصصين', 'بيئة اختبار وحوكمة التعليمات', 'مسارات اعتماد بشري', 'مرافقة في التهيئة والإطلاق'],
    },
  },
  {
    id: 'business',
    name: { en: 'Growth Workforce', ar: 'نمو الأعمال' },
    priceNote: { en: 'Tailored to role volume', ar: 'يتناسب مع عدد الأدوار' },
    highlighted: true,
    description: {
      en: 'For multi-department teams deploying digital employees alongside CRM or external tools.',
      ar: 'للفرق متعددة الإدارات التي توظف الموظفين الرقميين مع CRM أو الأنظمة الخارجية.',
    },
    features: {
      en: ['Expanded digital employee roster', 'ENJAZ CRM workspace option', 'ENJAZ Agent Studio customization', 'Priority integration roadmap review'],
      ar: ['قائمة أوسع من الموظفين الرقميين', 'خيار مساحة العمل ENJAZ CRM', 'تخصيص عبر ENJAZ Agent Studio', 'أولوية في مراجعة خارطة التكاملات'],
    },
  },
  {
    id: 'enterprise',
    name: { en: 'Enterprise', ar: 'المؤسسات الكبرى' },
    priceNote: { en: 'Dedicated deployment plan', ar: 'خطة نشر مخصصة' },
    description: {
      en: 'For organizations requiring bespoke governance boundaries, multi-branch rollout, and dedicated architecture review.',
      ar: 'للمؤسسات التي تتطلب حدود حوكمة مخصصة ونشراً متعدد الفروع ومراجعة معمارية مخصصة.',
    },
    features: {
      en: ['Custom Agent Studio architecture', 'Granular role & approval policies', 'Dedicated deployment & security review', 'Executive enablement sessions'],
      ar: ['معمارية مخصصة لـ Agent Studio', 'سياسات صلاحيات واعتماد دقيقة', 'مراجعة مخصصة للأمان والنشر', 'جلسات تمكين للفرق القيادية'],
    },
  },
];
