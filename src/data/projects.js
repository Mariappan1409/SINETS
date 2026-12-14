import { MEDIA } from "./media";

/**
 * Verified SINETS project portfolio preserved directly from existing data,
 * upgraded with bespoke technology photography and full English + Arabic support.
 */

export const PROJECT_CATEGORIES = [
  { key: "All", en: "All", ar: "الكل" },
  { key: "Network Infrastructure", en: "Network Infrastructure", ar: "البنية التحتية للشبكات" },
  { key: "CCTV Surveillance", en: "CCTV Surveillance", ar: "أنظمة المراقبة CCTV" },
  { key: "Enterprise WiFi", en: "Enterprise WiFi", ar: "شبكات WiFi المؤسسية" },
  { key: "Server Installation", en: "Server Installation", ar: "تركيب الخوادم" },
  { key: "ELV Systems", en: "ELV Systems", ar: "أنظمة التيار الخفيف ELV" },
  { key: "Cyber Security", en: "Cyber Security", ar: "الأمن السيبراني" },
];

export const PROJECTS = [
  {
    id: "PRJ-01",
    slug: "corporate-network-infrastructure-dammam",
    title: {
      en: "Corporate Network Infrastructure",
      ar: "البنية التحتية لشبكة مقر مؤسسي",
    },
    location: { en: "Dammam, KSA", ar: "الدمام، السعودية" },
    region: { en: "Eastern Province", ar: "المنطقة الشرقية" },
    categoryKey: "Network Infrastructure",
    category: { en: "Network Infrastructure", ar: "البنية التحتية للشبكات" },
    industry: { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
    clientStatus: {
      en: "Confidential — Corporate Headquarters (Disclosure Pending Authorization)",
      ar: "سري — مقر مؤسسي رئيسي (الإفصاح بانتظار التفويض الرسمي)",
    },
    shortDescription: {
      en: "Complete LAN/WAN design and deployment for a multi-floor corporate headquarters with redundant connectivity.",
      ar: "تصميم وتنفيذ كامل لشبكات LAN/WAN لمقر مؤسسي متعدد الطوابق مع اتصال احتياطي عالي الاعتمادية.",
    },
    overview: {
      en: "Full-scale enterprise LAN/WAN engineering and structured backbone deployment for a multi-floor headquarters in Dammam, establishing resilient core-to-edge switching, segmented floor VLANs, and redundant WAN failover.",
      ar: "هندسة متكاملة لشبكات LAN/WAN وتمديدات العمود الفقري الضوئي لمقر مؤسسي متعدد الطوابق في الدمام، مع تأسيس سويتشات نواة وطرفية مرنة، وتقسيم VLANs للطوابق، وتحويل تلقائي احتياطي لخطوط WAN.",
    },
    scopeOfWork: {
      en: [
        "Core and access layer switching architecture across multiple corporate floors",
        "Dual-path fiber backbone and redundant WAN failover routing",
        "Segmented voice, data, guest, and management VLAN governance",
        "Full cable certification, rack labeling, and handover documentation",
      ],
      ar: [
        "تصميم معمارية السويتشات الأساسية والطرفية عبر طوابق المقر المؤسسي",
        "عمود فقري مزدوج المسار بالألياف الضوئية وتوجيه WAN احتياطي تلقائي",
        "تجزئة وحوكمة شبكات VLAN للصوت والبيانات والضيوف والإدارة",
        "اختبار واعتماد كامل التمديدات وترقيم الكبائن وتوثيق التسليم النهائي",
      ],
    },
    servicesDelivered: [
      { label: { en: "Network Infrastructure", ar: "البنية التحتية للشبكات" }, slug: "network-infrastructure" },
      { label: { en: "Structured Cabling", ar: "التمديدات الهيكلية" }, slug: "structured-cabling" },
      { label: { en: "Firewall Solutions", ar: "حلول جدران الحماية" }, slug: "firewall-solutions" },
    ],
    image: MEDIA.networkSwitches,
    gallery: [MEDIA.networkSwitches, MEDIA.datacenterCore],
  },
  {
    id: "PRJ-02",
    slug: "hospital-security-surveillance-khobar",
    title: {
      en: "Hospital Security & Surveillance",
      ar: "الأمن والمراقبة المرئية لمستشفى",
    },
    location: { en: "Khobar, KSA", ar: "الخبر، السعودية" },
    region: { en: "Eastern Province", ar: "المنطقة الشرقية" },
    categoryKey: "CCTV Surveillance",
    category: { en: "CCTV Surveillance", ar: "أنظمة المراقبة CCTV" },
    industry: { en: "Healthcare", ar: "الرعاية الصحية" },
    clientStatus: {
      en: "Confidential — Healthcare Facility (Disclosure Pending Authorization)",
      ar: "سري — منشأة رعاية صحية (الإفصاح بانتظار التفويض الرسمي)",
    },
    shortDescription: {
      en: "IP-based CCTV and access control integration across a healthcare facility with 24/7 monitoring capabilities.",
      ar: "تكامل أنظمة المراقبة المرئية IP والتحكم بالدخول في منشأة طبية مع قدرات مراقبة متواصلة 24/7.",
    },
    overview: {
      en: "Integrated physical security and IP video surveillance across clinical corridors, pharmacy vaults, emergency entrances, and perimeter zones in Khobar, engineered for uninterrupted 24/7 command-room monitoring.",
      ar: "منظومة أمن فيزيائي ومراقبة مرئية IP متكاملة تغطي الممرات السريرية والصيدليات ومداخل الطوارئ والمحيط الخارجي في الخبر، مصممة للعمل المتواصل في غرفة التحكم على مدار الساعة.",
    },
    scopeOfWork: {
      en: [
        "High-definition IP camera coverage across clinical and perimeter zones",
        "Centralized Video Management System (VMS) and 24/7 operator workstation",
        "Electronic access control for restricted clinical and pharmacy rooms",
        "Redundant NVR storage retention and uninterrupted power backup",
      ],
      ar: [
        "تغطية بكاميرات IP عالية الدقة للمناطق السريرية والمحيط الخارجي",
        "نظام إدارة فيديو مركزي (VMS) ومحطات تشغيل للمراقبة المستمرة 24/7",
        "أنظمة تحكم إلكتروني بالدخول للغرف السريرية ومخازن الصيدلة الحساسة",
        "وحدات تخزين NVR احتياطية وأنظمة طاقة غير منقطعة UPS",
      ],
    },
    servicesDelivered: [
      { label: { en: "CCTV Surveillance", ar: "كاميرات المراقبة CCTV" }, slug: "cctv-surveillance" },
      { label: { en: "Access Control Systems", ar: "أنظمة التحكم بالدخول" }, slug: "access-control-systems" },
      { label: { en: "Storage Solutions", ar: "حلول التخزين" }, slug: "storage-solutions" },
    ],
    image: MEDIA.cybersecurityOps,
    gallery: [MEDIA.cybersecurityOps, MEDIA.smartElvCommand],
  },
  {
    id: "PRJ-03",
    slug: "smart-campus-wifi-riyadh",
    title: {
      en: "Smart Campus WiFi Deployment",
      ar: "نشر شبكة WiFi لحرم تعليمي ذكي",
    },
    location: { en: "Riyadh, KSA", ar: "الرياض، السعودية" },
    region: { en: "Central Region", ar: "المنطقة الوسطى" },
    categoryKey: "Enterprise WiFi",
    category: { en: "Enterprise WiFi", ar: "شبكات WiFi المؤسسية" },
    industry: { en: "Education", ar: "التعليم" },
    clientStatus: {
      en: "Confidential — Educational Campus (Disclosure Pending Authorization)",
      ar: "سري — حرم تعليمي (الإفصاح بانتظار التفويض الرسمي)",
    },
    shortDescription: {
      en: "Enterprise-grade wireless network covering classrooms, labs, and administrative buildings for seamless connectivity.",
      ar: "شبكة لاسلكية مؤسسية تغطي القاعات الدراسية والمختبرات والمباني الإدارية لاتصال سلس ومستقر.",
    },
    overview: {
      en: "High-density enterprise wireless architecture deployed across lecture halls, research laboratories, and administrative wings in Riyadh to support uninterrupted mobility and secure role-based network access.",
      ar: "بنية لاسلكية مؤسسية عالية الكثافة نُفّذت عبر قاعات المحاضرات والمختبرات البحثية والأجنحة الإدارية في الرياض لدعم التنقل السلس والوصول الآمن القائم على الصلاحيات.",
    },
    scopeOfWork: {
      en: [
        "Predictive RF survey and post-deployment spectrum validation",
        "High-density access point mounting across classrooms, labs, and common areas",
        "Centralized controller governance with faculty, student, and guest policies",
        "Fiber uplift to distribution switches for congestion-free throughput",
      ],
      ar: [
        "مسح ترددي تنبؤي والتحقق الميداني من جودة التغطية بعد التشغيل",
        "تركيب نقاط وصول عالية الكثافة في القاعات والمختبرات والمساحات المشتركة",
        "إدارة مركزية بسياسات وصول مخصصة لأعضاء هيئة التدريس والطلاب والضيوف",
        "ترقية الربط الضوئي لموزعات الشبكة لضمان سرعة تدفق دون اختناق",
      ],
    },
    servicesDelivered: [
      { label: { en: "Enterprise WiFi Solutions", ar: "حلول WiFi للمؤسسات" }, slug: "enterprise-wifi-solutions" },
      { label: { en: "Wireless Networking", ar: "الشبكات اللاسلكية" }, slug: "wireless-networking" },
      { label: { en: "Network Infrastructure", ar: "البنية التحتية للشبكات" }, slug: "network-infrastructure" },
    ],
    image: MEDIA.wirelessCampus,
    gallery: [MEDIA.wirelessCampus, MEDIA.cloudEnterprise],
  },
  {
    id: "PRJ-04",
    slug: "data-center-server-room-jubail",
    title: {
      en: "Data Center & Server Room Setup",
      ar: "تأسيس مركز بيانات وغرفة خوادم",
    },
    location: { en: "Jubail, KSA", ar: "الجبيل، السعودية" },
    region: { en: "Eastern Province", ar: "المنطقة الشرقية" },
    categoryKey: "Server Installation",
    category: { en: "Server Installation", ar: "تركيب الخوادم" },
    industry: { en: "Manufacturing", ar: "التصنيع والصناعة" },
    clientStatus: {
      en: "Confidential — Industrial Client (Disclosure Pending Authorization)",
      ar: "سري — عميل صناعي (الإفصاح بانتظار التفويض الرسمي)",
    },
    shortDescription: {
      en: "Server room design, rack installation, UPS integration, and structured cabling for an industrial client.",
      ar: "تصميم غرفة خوادم وتركيب الكبائن ودمج أنظمة UPS والتمديدات الهيكلية لعميل صناعي.",
    },
    overview: {
      en: "Turnkey server room buildout in Jubail Industrial City encompassing precision cabinet layout, dual-path UPS power distribution, structured fiber/copper patching, and core server commissioning.",
      ar: "تنفيذ متكامل لغرفة خوادم في مدينة الجبيل الصناعية يشمل تخطيط الكبائن وتوزيع الطاقة المزدوج عبر UPS وتنظيم الألياف والنحاس وتشغيل الخوادم الأساسية.",
    },
    scopeOfWork: {
      en: [
        "Server cabinet layout, hot/cold airflow planning, and structured containment",
        "Redundant UPS integration and metered PDU power distribution",
        "High-density Cat6A and fiber optic patch panel termination",
        "Enterprise server installation, RAID provisioning, and virtualization readiness",
      ],
      ar: [
        "تخطيط كبائن الخوادم وتنظيم تدفق الهواء الساخن والبارد والاحتواء المنظم",
        "دمج أنظمة UPS الاحتياطية ووحدات توزيع الطاقة الذكية PDU",
        "إنهاء وتنظيم لوحات Cat6A والألياف الضوئية عالية الكثافة",
        "تركيب الخوادم المؤسسية وتهيئة مصفوفات RAID والجاهزية للمحاكاة الافتراضية",
      ],
    },
    servicesDelivered: [
      { label: { en: "Server Installation", ar: "تركيب وتهيئة الخوادم" }, slug: "server-installation" },
      { label: { en: "Structured Cabling", ar: "التمديدات الهيكلية" }, slug: "structured-cabling" },
      { label: { en: "Virtualization", ar: "المحاكاة الافتراضية" }, slug: "virtualization" },
    ],
    image: MEDIA.datacenterCore,
    gallery: [MEDIA.datacenterCore, MEDIA.networkSwitches],
  },
  {
    id: "PRJ-05",
    slug: "retail-chain-elv-eastern-province",
    title: {
      en: "Retail Chain ELV Systems",
      ar: "أنظمة التيار الخفيف ELV لسلسلة متاجر",
    },
    location: { en: "Eastern Province, KSA", ar: "المنطقة الشرقية، السعودية" },
    region: { en: "Eastern Province", ar: "المنطقة الشرقية" },
    categoryKey: "ELV Systems",
    category: { en: "ELV Systems", ar: "أنظمة التيار الخفيف ELV" },
    industry: { en: "Retail", ar: "التجزئة" },
    clientStatus: {
      en: "Confidential — Multi-Site Retail Group (Disclosure Pending Authorization)",
      ar: "سري — مجموعة تجزئة متعددة الفروع (الإفصاح بانتظار التفويض الرسمي)",
    },
    shortDescription: {
      en: "Integrated PA, CCTV, and access control systems deployed across multiple retail outlets in the region.",
      ar: "تطبيق أنظمة النداء العام والمراقبة المرئية والتحكم بالدخول عبر عدة فروع تجارية في المنطقة.",
    },
    overview: {
      en: "Standardized multi-branch ELV rollout across retail showrooms in the Eastern Province, unifying background audio/PA paging, high-definition IP surveillance, and staff access control.",
      ar: "نشر موحّد لأنظمة التيار الخفيف ELV عبر معارض تجارية في المنطقة الشرقية يجمع بين أنظمة الصوت والنداء العام والمراقبة المرئية IP والتحكم بدخول الموظفين.",
    },
    scopeOfWork: {
      en: [
        "Multi-site Public Address (PA) and acoustic zoning installation",
        "IP CCTV retail floor, POS counter, and stockroom monitoring",
        "Staff access control and biometric attendance integration",
        "Standardized branch-level commissioning and ongoing AMC readiness",
      ],
      ar: [
        "تركيب أنظمة النداء العام وتوزيع المناطق الصوتية عبر الفروع",
        "مراقبة مرئية IP لصالات العرض ونقاط البيع والمستودعات",
        "تكامل أنظمة التحكم بدخول الموظفين مع أجهزة الحضور الحيوي",
        "تشغيل قياسي موحّد للفروع وتأهيلها لعقود الصيانة السنوية AMC",
      ],
    },
    servicesDelivered: [
      { label: { en: "ELV Systems", ar: "أنظمة التيار الخفيف ELV" }, slug: "elv-systems" },
      { label: { en: "CCTV Surveillance", ar: "كاميرات المراقبة CCTV" }, slug: "cctv-surveillance" },
      { label: { en: "Biometric Attendance", ar: "الحضور الحيوي" }, slug: "biometric-attendance" },
    ],
    image: MEDIA.smartElvCommand,
    gallery: [MEDIA.smartElvCommand, MEDIA.wirelessCampus],
  },
  {
    id: "PRJ-06",
    slug: "oil-gas-cyber-security-ras-tanura",
    title: {
      en: "Oil & Gas Facility Cyber Security",
      ar: "الأمن السيبراني لمنشأة نفط وغاز",
    },
    location: { en: "Ras Tanura, KSA", ar: "رأس تنورة، السعودية" },
    region: { en: "Eastern Province", ar: "المنطقة الشرقية" },
    categoryKey: "Cyber Security",
    category: { en: "Cyber Security", ar: "الأمن السيبراني" },
    industry: { en: "Oil & Gas", ar: "النفط والغاز" },
    clientStatus: {
      en: "Confidential — Energy Sector Facility (Disclosure Pending Authorization)",
      ar: "سري — منشأة في قطاع الطاقة (الإفصاح بانتظار التفويض الرسمي)",
    },
    shortDescription: {
      en: "Next-generation firewall deployment and network segmentation for critical industrial infrastructure.",
      ar: "نشر جدران حماية من الجيل التالي وعزل الشبكات لبنية تحتية صناعية حساسة.",
    },
    overview: {
      en: "Perimeter hardening and strict network segmentation engineered for an energy-sector facility in Ras Tanura, isolating critical operational networks behind high-availability next-generation firewalls.",
      ar: "تحصين محيط الشبكة وعزلها بدقة لمنشأة في قطاع الطاقة برأس تنورة، لفصل الشبكات التشغيلية الحرجة خلف جدران حماية عالية التوافر من الجيل التالي.",
    },
    scopeOfWork: {
      en: [
        "High-availability Next-Generation Firewall (NGFW) pair deployment",
        "Strict VLAN & zone segmentation separating operational and corporate traffic",
        "Encrypted site-to-site VPN tunnels and intrusion prevention policies",
        "Comprehensive security rule audit and failover validation",
      ],
      ar: [
        "نشر زوج متكامل عالي التوافر من جدران الحماية المتقدمة (NGFW)",
        "عزل صارم للشبكات والمناطق الأمنية للفصل بين حركة التشغيل والشبكة الإدارية",
        "أنفاق VPN مشفّرة بين المواقع وتفعيل سياسات منع التسلل IPS",
        "تدقيق شامل لقواعد الحماية والتحقق من آليات التحويل التلقائي",
      ],
    },
    servicesDelivered: [
      { label: { en: "Cyber Security", ar: "الأمن السيبراني" }, slug: "cyber-security" },
      { label: { en: "Firewall Solutions", ar: "حلول جدران الحماية" }, slug: "firewall-solutions" },
      { label: { en: "System Integration", ar: "تكامل الأنظمة" }, slug: "system-integration" },
    ],
    image: MEDIA.cybersecurityOps,
    gallery: [MEDIA.cybersecurityOps, MEDIA.networkSwitches],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
