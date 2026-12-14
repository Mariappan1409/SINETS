import { MEDIA } from "./media";

/**
 * All 10 verified industries preserved from the existing codebase,
 * upgraded with bespoke technology imagery (zero construction/buildings)
 * and full English + Arabic localization.
 */

export const INDUSTRIES = [
  {
    id: "01",
    slug: "government",
    name: { en: "Government", ar: "القطاع الحكومي" },
    summary: {
      en: "High-security network backbones, encrypted communications, access governance, and resilient data infrastructure for public-sector entities.",
      ar: "شبكات نواة عالية الأمان، واتصالات مشفّرة، وحوكمة التحكم بالدخول، وبنية بيانات مرنة للجهات والمؤسسات الحكومية.",
    },
    keyNeeds: [
      { en: "Network Segmentation", ar: "عزل وتجزئة الشبكات" },
      { en: "Access Control", ar: "أنظمة التحكم بالدخول" },
      { en: "Structured Cabling", ar: "التمديدات الهيكلية" },
      { en: "IT Consulting", ar: "استشارات تقنية المعلومات" },
    ],
    image: MEDIA.cybersecurityOps,
  },
  {
    id: "02",
    slug: "healthcare",
    name: { en: "Healthcare", ar: "الرعاية الصحية" },
    summary: {
      en: "24/7 clinical uptime, redundant medical data storage, hospital-wide WiFi, IP surveillance, and uninterrupted ELV connectivity.",
      ar: "استمرارية تشغيل سريرية على مدار الساعة، وتخزين بيانات طبية احتياطي، وشبكات WiFi للمستشفيات، ومراقبة IP وأنظمة ELV موثوقة.",
    },
    keyNeeds: [
      { en: "CCTV Surveillance", ar: "كاميرات المراقبة IP" },
      { en: "Enterprise WiFi", ar: "شبكات WiFi للمؤسسات" },
      { en: "Storage Solutions", ar: "حلول التخزين المؤسسي" },
      { en: "AMC Support", ar: "عقود الصيانة السنوية" },
    ],
    image: MEDIA.cloudEnterprise,
  },
  {
    id: "03",
    slug: "education",
    name: { en: "Education", ar: "التعليم والجامعات" },
    summary: {
      en: "High-density campus WiFi, smart classroom AV & video conferencing, fiber backbones, and campus-wide security monitoring.",
      ar: "شبكات WiFi عالية الكثافة للحرم التعليمي، وأنظمة المؤتمرات المرئية للقاعات الذكية، وشبكات ألياف ضوئية ومراقبة شاملة.",
    },
    keyNeeds: [
      { en: "Enterprise WiFi", ar: "شبكات WiFi للحرم" },
      { en: "Video Conferencing", ar: "المؤتمرات المرئية" },
      { en: "Structured Cabling", ar: "التمديدات الهيكلية" },
      { en: "Virtualization", ar: "المحاكاة الافتراضية" },
    ],
    image: MEDIA.wirelessCampus,
  },
  {
    id: "04",
    slug: "manufacturing",
    name: { en: "Manufacturing", ar: "التصنيع والصناعة" },
    summary: {
      en: "Ruggedized industrial networking, server room architecture, biometric shift attendance, and proactive maintenance for continuous production.",
      ar: "شبكات صناعية متينة، وتصميم غرف الخوادم، وأنظمة الحضور الحيوية للمناوبات، وصيانة استباقية لاستمرارية الإنتاج.",
    },
    keyNeeds: [
      { en: "Network Infrastructure", ar: "البنية التحتية للشبكات" },
      { en: "Biometric Attendance", ar: "الحضور والانصراف الحيوي" },
      { en: "Server Installation", ar: "تركيب وتهيئة الخوادم" },
      { en: "Annual Maintenance", ar: "الصيانة السنوية" },
    ],
    image: MEDIA.datacenterCore,
  },
  {
    id: "05",
    slug: "retail",
    name: { en: "Retail", ar: "التجزئة والمتاجر" },
    summary: {
      en: "Multi-outlet ELV systems, POS-grade wireless reliability, IP surveillance, and centralized branch VPN connectivity.",
      ar: "أنظمة ELV متعددة الفروع، وموثوقية لاسلكية لنقاط البيع، ومراقبة IP، وربط مركزي آمن عبر VPN للفروع.",
    },
    keyNeeds: [
      { en: "ELV Systems", ar: "أنظمة التيار الخفيف ELV" },
      { en: "CCTV Surveillance", ar: "المراقبة المرئية" },
      { en: "Wireless Networking", ar: "الشبكات اللاسلكية" },
      { en: "Firewall Solutions", ar: "جدران الحماية" },
    ],
    image: MEDIA.smartElvCommand,
  },
  {
    id: "06",
    slug: "hospitality",
    name: { en: "Hospitality", ar: "الضيافة والفنادق" },
    summary: {
      en: "Seamless guest WiFi experiences, IP telephony, public address, smart room ELV integration, and discreet security architecture.",
      ar: "تجربة WiFi سلسة للنزلاء، وهواتف IP، وأنظمة النداء العام، وتكامل الغرف الذكية وأمن متكامل عالي السرية.",
    },
    keyNeeds: [
      { en: "Enterprise WiFi", ar: "شبكات WiFi للضيافة" },
      { en: "IP Telephony", ar: "الاتصالات الهاتفية IP" },
      { en: "ELV Systems", ar: "أنظمة المباني الذكية" },
      { en: "AMC Support", ar: "دعم الصيانة السنوية" },
    ],
    image: MEDIA.wirelessCampus,
  },
  {
    id: "07",
    slug: "commercial-buildings",
    name: { en: "Commercial Enterprises", ar: "المقرات والمؤسسات التجارية" },
    summary: {
      en: "Turnkey smart-workspace ELV, structured copper and fiber risers, access control, BMS connectivity, and executive boardroom AV.",
      ar: "أنظمة مقرات عمل ذكية متكاملة، وتمديدات نحاسية وضوئية، والتحكم بالدخول، وأنظمة القاعات التنفيذية السمعية والبصرية.",
    },
    keyNeeds: [
      { en: "Structured Cabling", ar: "التمديدات الهيكلية" },
      { en: "ELV Systems", ar: "أنظمة ELV" },
      { en: "Access Control", ar: "التحكم بالدخول" },
      { en: "Video Conferencing", ar: "المؤتمرات المرئية" },
    ],
    image: MEDIA.smartElvCommand,
  },
  {
    id: "08",
    slug: "oil-and-gas",
    name: { en: "Oil & Gas", ar: "النفط والغاز والطاقة" },
    summary: {
      en: "Mission-critical perimeter cyber security, firewall segmentation, industrial server rooms, and ruggedized Eastern Province field connectivity.",
      ar: "أمن سيبراني محيطي للمنشآت الحيوية، وعزل جدران الحماية، وغرف خوادم صناعية، واتصال ميداني متين في المنطقة الشرقية.",
    },
    keyNeeds: [
      { en: "Cyber Security", ar: "الأمن السيبراني" },
      { en: "Firewall Solutions", ar: "جدران الحماية المتقدمة" },
      { en: "Server Installation", ar: "غرف الخوادم" },
      { en: "System Integration", ar: "تكامل الأنظمة" },
    ],
    image: MEDIA.cybersecurityOps,
  },
  {
    id: "09",
    slug: "logistics",
    name: { en: "Logistics", ar: "اللوجستيات وسلاسل الإمداد" },
    summary: {
      en: "High-bay warehouse wireless coverage, fleet gate ANPR/CCTV surveillance, biometric access, and cloud-synchronized operations.",
      ar: "تغطية لاسلكية للمستودعات الكبرى، ومراقبة بوابات الأساطيل بتقنية ANPR/CCTV، ودخول حيوي وعمليات متزامنة سحابياً.",
    },
    keyNeeds: [
      { en: "Wireless Networking", ar: "الشبكات اللاسلكية" },
      { en: "CCTV Surveillance", ar: "كاميرات المراقبة" },
      { en: "Cloud Services", ar: "الخدمات السحابية" },
      { en: "Biometric Attendance", ar: "الأنظمة الحيوية" },
    ],
    image: MEDIA.networkSwitches,
  },
  {
    id: "10",
    slug: "financial-institutions",
    name: { en: "Financial Institutions", ar: "المؤسسات المالية" },
    summary: {
      en: "Zero-trust network infrastructure, redundant data storage, next-gen firewalls, and uninterrupted branch-to-HQ resilience.",
      ar: "بنية شبكية بمبدأ الثقة الصفرية، وتخزين بيانات احتياطي، وجدران حماية متقدمة، واستمرارية اتصال الفروع بالمقر الرئيسي.",
    },
    keyNeeds: [
      { en: "Cyber Security", ar: "الأمن السيبراني" },
      { en: "Firewall Solutions", ar: "جدران الحماية" },
      { en: "Storage Solutions", ar: "حلول التخزين" },
      { en: "Network Infrastructure", ar: "البنية الشبكية" },
    ],
    image: MEDIA.datacenterCore,
  },
];
