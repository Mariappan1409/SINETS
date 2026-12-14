/**
 * Transparently structured client, certification, news, and career templates
 * with full English + Arabic support — zero fabricated logos, claims, or press.
 */

export const CLIENT_CATEGORIES = [
  { key: "All", en: "All", ar: "الكل" },
  { key: "Enterprise & Commercial", en: "Enterprise & Commercial", ar: "المؤسسات والشركات" },
  { key: "Industrial & Energy", en: "Industrial & Energy", ar: "الصناعة والطاقة" },
  { key: "Public & Healthcare", en: "Public & Healthcare", ar: "القطاع العام والصحي" },
  { key: "Technology Alliances", en: "Technology Alliances", ar: "التحالفات التقنية" },
];

export const CLIENT_PARTNER_SLOTS = [
  {
    id: "SLOT-01",
    isPlaceholder: true,
    categoryKey: "Industrial & Energy",
    category: { en: "Industrial & Energy", ar: "الصناعة والطاقة" },
    label: { en: "Authorized Client Slot 01", ar: "مساحة عميل معتمد 01" },
    sector: {
      en: "Oil, Gas & Petrochemical — Eastern Province",
      ar: "النفط والغاز والبتروكيماويات — المنطقة الشرقية",
    },
    monogram: "IE-01",
    description: {
      en: "Reserved showcase for authorized industrial & energy infrastructure clients served across Dammam, Jubail, and Ras Tanura.",
      ar: "مساحة مخصصة لعرض شعارات عملاء قطاع الصناعة والطاقة المعتمدين في الدمام والجبيل ورأس تنورة.",
    },
  },
  {
    id: "SLOT-02",
    isPlaceholder: true,
    categoryKey: "Public & Healthcare",
    category: { en: "Public & Healthcare", ar: "القطاع العام والصحي" },
    label: { en: "Authorized Client Slot 02", ar: "مساحة عميل معتمد 02" },
    sector: {
      en: "Healthcare & Medical Complexes",
      ar: "المستشفيات والمجمعات الطبية",
    },
    monogram: "HC-02",
    description: {
      en: "Reserved showcase for hospital security, clinical WiFi, and 24/7 infrastructure partners.",
      ar: "مساحة مخصصة لشركاء الرعاية الصحية وأنظمة أمن المستشفيات وشبكات الاتصال السريرية.",
    },
  },
  {
    id: "SLOT-03",
    isPlaceholder: true,
    categoryKey: "Enterprise & Commercial",
    category: { en: "Enterprise & Commercial", ar: "المؤسسات والشركات" },
    label: { en: "Authorized Client Slot 03", ar: "مساحة عميل معتمد 03" },
    sector: {
      en: "Corporate Headquarters & Smart Workspaces",
      ar: "المقرات الرئيسية وبيئات العمل الذكية",
    },
    monogram: "EC-03",
    description: {
      en: "Reserved showcase for enterprise headquarters, multi-floor LAN/WAN, and smart ELV clients.",
      ar: "مساحة مخصصة لعملاء شبكات المقرات المؤسسية والأنظمة الذكية المتكاملة.",
    },
  },
  {
    id: "SLOT-04",
    isPlaceholder: true,
    categoryKey: "Public & Healthcare",
    category: { en: "Public & Healthcare", ar: "القطاع العام والصحي" },
    label: { en: "Authorized Client Slot 04", ar: "مساحة عميل معتمد 04" },
    sector: {
      en: "Government & Education Campuses",
      ar: "الجهات الحكومية والحرم التعليمي",
    },
    monogram: "GE-04",
    description: {
      en: "Reserved showcase for public-sector and educational campus networking partners.",
      ar: "مساحة مخصصة لشركاء القطاع الحكومي وشبكات الحرم الجامعي والتعليمي.",
    },
  },
  {
    id: "SLOT-05",
    isPlaceholder: true,
    categoryKey: "Technology Alliances",
    category: { en: "Technology Alliances", ar: "التحالفات التقنية" },
    label: { en: "Technology Partner Slot 05", ar: "شريك تقني 05" },
    sector: {
      en: "Enterprise Switching & Wireless Vendors",
      ar: "مصنّعو شبكات النواة والحلول اللاسلكية",
    },
    monogram: "TP-05",
    description: {
      en: "Reserved for authorized hardware and networking OEM partnership badges.",
      ar: "مخصصة لشارات الشراكة المعتمدة مع مصنّعي أجهزة الشبكات والاتصال.",
    },
  },
  {
    id: "SLOT-06",
    isPlaceholder: true,
    categoryKey: "Technology Alliances",
    category: { en: "Technology Alliances", ar: "التحالفات التقنية" },
    label: { en: "Technology Partner Slot 06", ar: "شريك تقني 06" },
    sector: {
      en: "Cyber Security & Firewall Vendors",
      ar: "مزودو الأمن السيبراني وجدران الحماية",
    },
    monogram: "TP-06",
    description: {
      en: "Reserved for certified next-generation firewall and security ecosystem partners.",
      ar: "مخصصة لشركاء جدران الحماية المتقدمة ومنظومات الأمن السيبراني.",
    },
  },
  {
    id: "SLOT-07",
    isPlaceholder: true,
    categoryKey: "Technology Alliances",
    category: { en: "Technology Alliances", ar: "التحالفات التقنية" },
    label: { en: "Technology Partner Slot 07", ar: "شريك تقني 07" },
    sector: {
      en: "Structured Cabling & Server OEMs",
      ar: "مصنّعو الكوابل الهيكلية والخوادم",
    },
    monogram: "TP-07",
    description: {
      en: "Reserved for copper/fiber structured cabling and server/storage vendor alliances.",
      ar: "مخصصة لتحالفات الكوابل النحاسية والضوئية والخوادم وأنظمة التخزين.",
    },
  },
  {
    id: "SLOT-08",
    isPlaceholder: true,
    categoryKey: "Technology Alliances",
    category: { en: "Technology Alliances", ar: "التحالفات التقنية" },
    label: { en: "Technology Partner Slot 08", ar: "شريك تقني 08" },
    sector: {
      en: "IP Surveillance & ELV Manufacturers",
      ar: "مصنّعو المراقبة IP وأنظمة ELV",
    },
    monogram: "TP-08",
    description: {
      en: "Reserved for authorized VMS, CCTV, access control, and smart-system manufacturers.",
      ar: "مخصصة لمصنّعي أنظمة إدارة الفيديو والمراقبة والتحكم بالدخول والأنظمة الذكية.",
    },
  },
];

export const CERTIFICATION_SLOTS = [
  {
    id: "CERT-01",
    isPlaceholder: true,
    code: { en: "ACCREDITATION SLOT 01", ar: "مساحة اعتماد 01" },
    title: {
      en: "Quality & Engineering Management Standard",
      ar: "معايير إدارة الجودة والعمليات الهندسية",
    },
    status: {
      en: "Awaiting verified ISO / accreditation certificate details",
      ar: "بانتظار إدراج تفاصيل شهادات الجودة والاعتماد الرسمية",
    },
  },
  {
    id: "CERT-02",
    isPlaceholder: true,
    code: { en: "ACCREDITATION SLOT 02", ar: "مساحة اعتماد 02" },
    title: {
      en: "Vendor & Network Engineering Accreditations",
      ar: "اعتمادات المصنّعين وهندسة الشبكات",
    },
    status: {
      en: "Awaiting verified OEM partner tier & engineer certifications",
      ar: "بانتظار إدراج مستويات الشراكة الرسمية وشهادات المهندسين",
    },
  },
  {
    id: "CERT-03",
    isPlaceholder: true,
    code: { en: "ACCREDITATION SLOT 03", ar: "مساحة اعتماد 03" },
    title: {
      en: "Saudi Regulatory & Security Licensing",
      ar: "التراخيص التنظيمية والأمنية في المملكة",
    },
    status: {
      en: "Awaiting verified Kingdom compliance & licensing records",
      ar: "بانتظار إدراج سجلات الامتثال والتراخيص المعتمدة في المملكة",
    },
  },
];

export const NEWS_CATEGORIES = [
  { key: "All", en: "All", ar: "الكل" },
  { key: "Infrastructure Insights", en: "Infrastructure Insights", ar: "رؤى البنية التحتية" },
  { key: "Cyber Security", en: "Cyber Security", ar: "الأمن السيبراني" },
  { key: "Company Briefings", en: "Company Briefings", ar: "بيانات الشركة" },
];

export const NEWS_ITEMS = [
  {
    id: "NEWS-01",
    isPlaceholder: true,
    categoryKey: "Infrastructure Insights",
    category: { en: "Infrastructure Insights", ar: "رؤى البنية التحتية" },
    dateLabel: { en: "Editorial Template — Pending Date", ar: "قالب تحريري — بانتظار التاريخ" },
    readTime: { en: "Technical Brief", ar: "إحاطة فنية" },
    title: {
      en: "[Template] Designing Redundant Structured Cabling & Fiber Backbones for Eastern Province Enterprises",
      ar: "[قالب] تصميم الكوابل الهيكلية والألياف الضوئية الاحتياطية لمؤسسات المنطقة الشرقية",
    },
    excerpt: {
      en: "Template briefing examining Cat6A and single-mode fiber topology standards, MDF/IDF pathway resilience, and Fluke certification best practices for multi-floor Saudi enterprises.",
      ar: "إحاطة فنية تستعرض معايير Cat6A والألياف الضوئية أحادية النمط ومرونة مسارات MDF/IDF وأفضل ممارسات اختبارات الاعتماد للشركات في المملكة.",
    },
    topics: [
      { en: "Structured Cabling", ar: "التمديدات الهيكلية" },
      { en: "Network Infrastructure", ar: "البنية الشبكية" },
      { en: "Dammam", ar: "الدمام" },
    ],
  },
  {
    id: "NEWS-02",
    isPlaceholder: true,
    categoryKey: "Cyber Security",
    category: { en: "Cyber Security", ar: "الأمن السيبراني" },
    dateLabel: { en: "Editorial Template — Pending Date", ar: "قالب تحريري — بانتظار التاريخ" },
    readTime: { en: "Security Brief", ar: "إحاطة أمنية" },
    title: {
      en: "[Template] Network Segmentation & Next-Generation Firewall Strategy for Industrial Operations",
      ar: "[قالب] استراتيجية عزل الشبكات وجدران الحماية المتقدمة للعمليات الصناعية",
    },
    excerpt: {
      en: "Template briefing outlining high-availability NGFW architecture, VLAN isolation, and operational resilience frameworks for manufacturing and energy-sector environments.",
      ar: "إحاطة أمنية توضح معمارية جدران الحماية عالية التوافر وعزل VLANs وأطر المرونة التشغيلية لقطاعات التصنيع والطاقة.",
    },
    topics: [
      { en: "Cyber Security", ar: "الأمن السيبراني" },
      { en: "Firewall Solutions", ar: "جدران الحماية" },
      { en: "Industrial", ar: "القطاع الصناعي" },
    ],
  },
  {
    id: "NEWS-03",
    isPlaceholder: true,
    categoryKey: "Company Briefings",
    category: { en: "Company Briefings", ar: "بيانات الشركة" },
    dateLabel: { en: "Editorial Template — Pending Date", ar: "قالب تحريري — بانتظار التاريخ" },
    readTime: { en: "Corporate Update", ar: "تحديث مؤسسي" },
    title: {
      en: "[Template] SINETS Official Announcements, Project Milestones & Saudi Expansion Updates",
      ar: "[قالب] الإعلانات الرسمية لشركة سينتس ومحطات المشاريع والتوسع في المملكة",
    },
    excerpt: {
      en: "Dedicated editorial slot for authorized SINETS Solutions press releases, completed project case studies, and new strategic technology partnerships.",
      ar: "مساحة تحريرية مخصصة للبيانات الصحفية المعتمدة ودراسات الحالة المنجزة والشراكات التقنية الاستراتيجية لشركة سينتس.",
    },
    topics: [
      { en: "SINETS", ar: "سينتس" },
      { en: "Saudi Arabia", ar: "السعودية" },
      { en: "Announcements", ar: "إعلانات رسمية" },
    ],
  },
];

export const CAREER_OPENINGS = [
  {
    id: "ROLE-01",
    isPlaceholder: true,
    title: {
      en: "[Template Role] Network & Infrastructure Engineer",
      ar: "[قالب وظيفي] مهندس شبكات وبنية تحتية",
    },
    department: { en: "Network Engineering", ar: "هندسة الشبكات" },
    location: { en: "Dammam, Saudi Arabia", ar: "الدمام، المملكة العربية السعودية" },
    employmentType: { en: "Full-Time — Template Listing", ar: "دوام كامل — قالب وظيفي" },
    summary: {
      en: "Template role structure for certified routing, switching, enterprise WiFi, and firewall deployment engineers supporting Eastern Province and Kingdom-wide client sites.",
      ar: "قالب دور وظيفي لمهندسي التوجيه والسويتشات وشبكات WiFi المؤسسية وجدران الحماية المعتمدين لدعم مواقع العملاء في المنطقة الشرقية ومختلف مناطق المملكة.",
    },
  },
  {
    id: "ROLE-02",
    isPlaceholder: true,
    title: {
      en: "[Template Role] ELV & Security Systems Specialist",
      ar: "[قالب وظيفي] أخصائي أنظمة ELV والأمن الإلكتروني",
    },
    department: { en: "ELV & Physical Security", ar: "التيار الخفيف والأمن الفيزيائي" },
    location: {
      en: "Dammam / Eastern Province, Saudi Arabia",
      ar: "الدمام / المنطقة الشرقية، السعودية",
    },
    employmentType: { en: "Full-Time — Template Listing", ar: "دوام كامل — قالب وظيفي" },
    summary: {
      en: "Template role structure for engineers experienced in IP CCTV, access control, biometric attendance, PA/AV systems, and structured cabling supervision.",
      ar: "قالب دور وظيفي للمهندسين ذوي الخبرة في كاميرات المراقبة IP والتحكم بالدخول والحضور الحيوي والأنظمة السمعية والبصرية والإشراف على الكوابل الهيكلية.",
    },
  },
  {
    id: "ROLE-03",
    isPlaceholder: true,
    title: {
      en: "[Template Role] Systems & AMC Support Technician",
      ar: "[قالب وظيفي] فني دعم أنظمة وعقود صيانة سنوية",
    },
    department: { en: "Managed Support & Maintenance", ar: "الدعم المُدار والصيانة" },
    location: { en: "Dammam, Saudi Arabia", ar: "الدمام، المملكة العربية السعودية" },
    employmentType: { en: "Full-Time — Template Listing", ar: "دوام كامل — قالب وظيفي" },
    summary: {
      en: "Template role structure for preventive maintenance, SLA troubleshooting, server/storage support, and on-site client technical assistance.",
      ar: "قالب دور وظيفي لأخصائيي الصيانة الوقائية ومعالجة الأعطال وفق اتفاقيات مستوى الخدمة ودعم الخوادم والتخزين والمساندة الميدانية للعملاء.",
    },
  },
];
