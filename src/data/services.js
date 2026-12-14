import { MEDIA } from "./media";

/**
 * All 20 verified SINETS service lines preserved from the existing codebase,
 * grouped into four engineering disciplines with full English + Arabic support
 * and bespoke technology visuals.
 */

export const SERVICE_CATEGORIES = [
  { key: "All", en: "All", ar: "الكل" },
  {
    key: "Connectivity & Cabling",
    en: "Connectivity & Cabling",
    ar: "الشبكات والتمديدات الهيكلية",
    tagline: {
      en: "Optical backbones, resilient LAN/WAN switching, and high-density wireless mobility.",
      ar: "العمود الفقري الضوئي، وشبكات LAN/WAN المرنة، والتغطية اللاسلكية عالية الكثافة.",
    },
    image: MEDIA.networkSwitches,
  },
  {
    key: "Core Infrastructure & Cloud",
    en: "Core Infrastructure & Cloud",
    ar: "البنية التحتية والحوسبة السحابية",
    tagline: {
      en: "Enterprise compute clusters, SAN/NAS storage, virtualization, and hybrid cloud readiness.",
      ar: "مراكز الخوادم المؤسسية، وتخزين SAN/NAS، والمحاكاة الافتراضية، وجاهزية السحابة الهجينة.",
    },
    image: MEDIA.datacenterCore,
  },
  {
    key: "Cyber Security & Surveillance",
    en: "Cyber Security & Surveillance",
    ar: "الأمن السيبراني والمراقبة الذكية",
    tagline: {
      en: "Zero-trust network defense, next-gen firewalls, IP video analytics, and biometric access.",
      ar: "دفاع شبكي بمبدأ الثقة الصفرية، وجدران حماية متقدمة، ومراقبة IP وتحكم حيوي بالدخول.",
    },
    image: MEDIA.cybersecurityOps,
  },
  {
    key: "Smart ELV & Managed Support",
    en: "Smart ELV & Managed Support",
    ar: "أنظمة ELV الذكية والدعم المُدار",
    tagline: {
      en: "Unified voice, boardroom AV, smart ELV integration, IT consulting, and 24/7 SLA stewardship.",
      ar: "الاتصالات الموحدة، وتجهيزات القاعات التنفيذية، وتكامل ELV، والاستشارات وعقود الصيانة 24/7.",
    },
    image: MEDIA.smartElvCommand,
  },
];

export const SERVICES = [
  {
    id: "01",
    slug: "structured-cabling",
    categoryKey: "Connectivity & Cabling",
    category: { en: "Connectivity & Cabling", ar: "الشبكات والتمديدات الهيكلية" },
    iconName: "Cable",
    title: { en: "Structured Cabling", ar: "التمديدات الهيكلية للشبكات" },
    shortDescription: {
      en: "Professional copper and fiber cabling systems for reliable connectivity.",
      ar: "أنظمة تمديدات نحاسية وألياف ضوئية احترافية لاتصال مؤسسي عالي الاعتمادية.",
    },
    overview: {
      en: "Precision-engineered copper (Cat6 / Cat6A) and single-mode / multi-mode fiber optic backbone installations built for high-density enterprise campuses, industrial facilities, and data centers across Saudi Arabia.",
      ar: "تمديدات هندسية دقيقة للكوابل النحاسية (Cat6 / Cat6A) والعمود الفقري للألياف الضوئية أحادية ومتعددة الأنماط المصممة للمقرات المؤسسية والمرافق الصناعية ومراكز البيانات في المملكة.",
    },
    capabilities: {
      en: [
        "Cat6 / Cat6A shielded and unshielded horizontal cabling",
        "Single-mode & multi-mode fiber optic backbone termination and splicing",
        "MDF / IDF rack dressing, patch panel termination, and cable management",
        "Fluke certification testing and full as-built documentation",
      ],
      ar: [
        "تمديدات أفقية Cat6 / Cat6A محمية وغير محمية وفق المعايير العالمية",
        "لحام وإنهاء كوابل الألياف الضوئية أحادية ومتعددة الأنماط للعمود الفقري",
        "تنظيم كبائن MDF / IDF وإنهاء لوحات التوصيل وإدارة مسارات الكوابل",
        "اختبارات الاعتماد بأجهزة Fluke وتوثيق كامل للمخططات التنفيذية",
      ],
    },
    applications: {
      en: [
        "Multi-floor corporate headquarters",
        "Industrial plants & control rooms",
        "Healthcare & educational campuses",
        "Server rooms & data center pathways",
      ],
      ar: [
        "المقرات المؤسسية متعددة الطوابق",
        "المنشآت الصناعية وغرف التحكم",
        "المجمعات الصحية والحرم التعليمي",
        "غرف الخوادم ومسارات مراكز البيانات",
      ],
    },
    relevantIndustries: [
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Manufacturing", ar: "التصنيع" },
      { en: "Government", ar: "القطاع الحكومي" },
    ],
    relatedSlugs: ["network-infrastructure", "server-installation", "elv-systems"],
    image: MEDIA.datacenterCore,
  },
  {
    id: "02",
    slug: "network-infrastructure",
    categoryKey: "Connectivity & Cabling",
    category: { en: "Connectivity & Cabling", ar: "الشبكات والتمديدات الهيكلية" },
    iconName: "Network",
    title: { en: "Network Infrastructure", ar: "البنية التحتية للشبكات" },
    shortDescription: {
      en: "Scalable LAN/WAN design, deployment, and optimization for enterprises.",
      ar: "تصميم وتنفيذ وتحسين شبكات LAN/WAN قابلة للتوسع للمؤسسات.",
    },
    overview: {
      en: "Resilient, high-availability enterprise routing, switching, and WAN architectures engineered to eliminate single points of failure and sustain mission-critical business continuity.",
      ar: "معماريات توجيه وسويتشات وربط WAN عالية التوافر مصممة لإزالة نقاط الفشل الأحادية وضمان استمرارية الأعمال الحيوية للمؤسسات.",
    },
    capabilities: {
      en: [
        "Core, distribution, and access layer switching architecture",
        "Redundant LAN / WAN routing and VLAN segmentation",
        "SD-WAN and multi-site branch interconnectivity",
        "Network performance audits, QoS tuning, and throughput optimization",
      ],
      ar: [
        "تصميم طبقات النواة والتوزيع والوصول للسويتشات المؤسسية",
        "توجيه LAN / WAN احتياطي وتجزئة الشبكات الافتراضية VLAN",
        "تقنيات SD-WAN والربط الآمن بين المقر الرئيسي والفروع المتعددة",
        "تدقيق أداء الشبكة وضبط جودة الخدمة QoS وتحسين التدفق",
      ],
    },
    applications: {
      en: [
        "Headquarters & multi-branch enterprise networks",
        "High-availability industrial control networks",
        "Campus-wide backbone upgrades",
      ],
      ar: [
        "شبكات المقرات الرئيسية والفروع المتعددة",
        "شبكات التحكم الصناعي عالية الاعتمادية",
        "تحديث العمود الفقري للشبكات في المجمعات الكبرى",
      ],
    },
    relevantIndustries: [
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
    ],
    relatedSlugs: ["structured-cabling", "enterprise-wifi-solutions", "firewall-solutions"],
    image: MEDIA.networkSwitches,
  },
  {
    id: "03",
    slug: "wireless-networking",
    categoryKey: "Connectivity & Cabling",
    category: { en: "Connectivity & Cabling", ar: "الشبكات والتمديدات الهيكلية" },
    iconName: "Wifi",
    title: { en: "Wireless Networking", ar: "الشبكات اللاسلكية" },
    shortDescription: {
      en: "High-performance wireless solutions for seamless mobility and coverage.",
      ar: "حلول شبكات لاسلكية عالية الأداء لتغطية شاملة وتنقل سلس.",
    },
    overview: {
      en: "Predictive RF site surveys and industrial-grade wireless deployments engineered for warehouse logistics, corporate offices, and outdoor yard connectivity.",
      ar: "مسوحات ترددية تنبؤية ونشر أنظمة لاسلكية صناعية ومؤسسية مصممة لمستودعات اللوجستيات والمكاتب والساحات التشغيلية الخارجية.",
    },
    capabilities: {
      en: [
        "RF spectrum analysis and coverage heat-mapping",
        "Point-to-point and point-to-multipoint wireless bridges",
        "Indoor and weatherproof outdoor access point deployment",
        "Seamless roaming optimization for mobile terminals and voice",
      ],
      ar: [
        "تحليل الطيف الترددي ورسم خرائط التغطية الحرارية",
        "جسور الربط اللاسلكي من نقطة إلى نقطة ومن نقطة إلى عدة نقاط",
        "تركيب نقاط وصول داخلية وخارجية مقاومة للعوامل الجوية",
        "تحسين التجوال السلس للأجهزة المحمولة والاتصالات الصوتية",
      ],
    },
    applications: {
      en: [
        "Logistics warehouses & port terminals",
        "Corporate workspaces & hospitality venues",
        "Inter-building wireless backhaul",
      ],
      ar: [
        "مستودعات اللوجستيات ومحطات الشحن",
        "بيئات العمل المؤسسية ومرافق الضيافة",
        "الربط اللاسلكي بين المباني المتجاورة",
      ],
    },
    relevantIndustries: [
      { en: "Logistics", ar: "اللوجستيات" },
      { en: "Manufacturing", ar: "التصنيع" },
      { en: "Hospitality", ar: "الضيافة" },
      { en: "Retail", ar: "التجزئة" },
    ],
    relatedSlugs: ["enterprise-wifi-solutions", "network-infrastructure", "ip-telephony"],
    image: MEDIA.wirelessCampus,
  },
  {
    id: "04",
    slug: "enterprise-wifi-solutions",
    categoryKey: "Connectivity & Cabling",
    category: { en: "Connectivity & Cabling", ar: "الشبكات والتمديدات الهيكلية" },
    iconName: "Radio",
    title: { en: "Enterprise WiFi Solutions", ar: "حلول WiFi للمؤسسات" },
    shortDescription: {
      en: "Secure, managed WiFi networks for offices, campuses, and facilities.",
      ar: "شبكات WiFi آمنة ومُدارة مركزياً للمكاتب والحرم الجامعي والمرافق الكبرى.",
    },
    overview: {
      en: "Centralized, high-density WiFi architectures featuring role-based guest portals, RADIUS authentication, and granular bandwidth governance across multi-building facilities.",
      ar: "معماريات WiFi مركزية عالية الكثافة تتضمن بوابات ضيوف حسب الصلاحيات ومصادقة RADIUS وحوكمة دقيقة لعرض النطاق عبر المرافق متعددة المباني.",
    },
    capabilities: {
      en: [
        "Controller-based and cloud-managed enterprise WiFi deployments",
        "802.1X / RADIUS authentication and VLAN isolation",
        "Captive portal design for visitors and campus guests",
        "High-density auditorium, classroom, and atrium RF engineering",
      ],
      ar: [
        "نشر شبكات WiFi مؤسسية بإدارة مركزية أو سحابية",
        "مصادقة 802.1X / RADIUS وعزل الشبكات الافتراضية",
        "تصميم بوابات دخول ذكية للزوار وضيوف الحرم",
        "هندسة ترددية عالية الكثافة للقاعات والمدرجات والمساحات المفتوحة",
      ],
    },
    applications: {
      en: [
        "University & school campuses",
        "Hospitals & clinical complexes",
        "Corporate towers & retail malls",
      ],
      ar: [
        "الحرم الجامعي والمدارس",
        "المستشفيات والمجمعات الطبية",
        "الأبراج المؤسسية والمراكز التجارية",
      ],
    },
    relevantIndustries: [
      { en: "Education", ar: "التعليم" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Hospitality", ar: "الضيافة" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
    ],
    relatedSlugs: ["wireless-networking", "network-infrastructure", "cyber-security"],
    image: MEDIA.wirelessCampus,
  },
  {
    id: "05",
    slug: "server-installation",
    categoryKey: "Core Infrastructure & Cloud",
    category: { en: "Core Infrastructure & Cloud", ar: "البنية التحتية والحوسبة السحابية" },
    iconName: "Server",
    title: { en: "Server Installation", ar: "تركيب وتهيئة الخوادم" },
    shortDescription: {
      en: "Expert server setup, configuration, and integration for your business.",
      ar: "إعداد وتكوين وتكامل احترافي للخوادم وغرف مراكز البيانات لأعمالك.",
    },
    overview: {
      en: "End-to-end physical server room buildouts, rack-and-stack commissioning, UPS power conditioning, and enterprise operating system configuration built for sustained uptime.",
      ar: "تأسيس متكامل لغرف الخوادم وتركيب الكبائن وتنظيم الطاقة الاحتياطية UPS وتكوين أنظمة التشغيل المؤسسية لضمان استمرارية التشغيل.",
    },
    capabilities: {
      en: [
        "Rack, blade, and tower server commissioning and RAID configuration",
        "Server room environmental integration, PDU & UPS backup systems",
        "Active Directory, DNS, DHCP, and domain infrastructure setup",
        "Hardware lifecycle commissioning and baseline hardening",
      ],
      ar: [
        "تشغيل خوادم Rack وBlade وTower وتهيئة مصفوفات RAID",
        "تكامل بيئة غرفة الخوادم ووحدات توزيع الطاقة PDU وأنظمة UPS",
        "إعداد البنية الأساسية لخدمات Active Directory وDNS وDHCP",
        "تحصين الإعدادات الأمنية الأساسية وتوثيق دورة حياة الأجهزة",
      ],
    },
    applications: {
      en: [
        "On-premise corporate data centers",
        "Industrial plant server rooms",
        "Branch office compute nodes",
      ],
      ar: [
        "مراكز البيانات المؤسسية الداخلية",
        "غرف الخوادم في المنشآت الصناعية",
        "عقد الحوسبة في مكاتب الفروع",
      ],
    },
    relevantIndustries: [
      { en: "Manufacturing", ar: "التصنيع" },
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
    ],
    relatedSlugs: ["storage-solutions", "virtualization", "structured-cabling"],
    image: MEDIA.datacenterCore,
  },
  {
    id: "06",
    slug: "storage-solutions",
    categoryKey: "Core Infrastructure & Cloud",
    category: { en: "Core Infrastructure & Cloud", ar: "البنية التحتية والحوسبة السحابية" },
    iconName: "HardDrive",
    title: { en: "Storage Solutions", ar: "حلول التخزين المؤسسي" },
    shortDescription: {
      en: "SAN, NAS, and hybrid storage systems for data protection and growth.",
      ar: "أنظمة تخزين SAN وNAS والتخزين الهجين لحماية البيانات ومواكبة النمو.",
    },
    overview: {
      en: "Scalable SAN, NAS, and hybrid enterprise storage arrays with automated replication and disaster-recovery readiness for high-volume operational data.",
      ar: "مصفوفات تخزين مؤسسية قابلة للتوسع (SAN وNAS وهجينة) مع نسخ احتياطي متماثل تلقائي وجاهزية للتعافي من الكوارث لحجم البيانات التشغيلي الكبير.",
    },
    capabilities: {
      en: [
        "SAN and NAS architecture sizing and deployment",
        "Redundant iSCSI / Fibre Channel storage networking",
        "Automated local and offsite backup & snapshot policies",
        "Surveillance NVR high-retention storage engineering",
      ],
      ar: [
        "تصميم وتحديد سعات وتنفيذ أنظمة SAN وNAS",
        "شبكات تخزين احتياطية بتقنيات iSCSI وFibre Channel",
        "سياسات نسخ احتياطي محلي وخارجي ولقطات تلقائية مجدولة",
        "هندسة تخزين عالية السعة لحفظ تسجيلات المراقبة المرئية NVR",
      ],
    },
    applications: {
      en: [
        "Enterprise ERP and database hosting",
        "Medical imaging & healthcare archives",
        "High-capacity CCTV retention infrastructure",
      ],
      ar: [
        "استضافة أنظمة ERP وقواعد البيانات المؤسسية",
        "أرشفة الصور الطبية وملفات الرعاية الصحية",
        "بنية تخزين طويلة الأمد لتسجيلات كاميرات المراقبة",
      ],
    },
    relevantIndustries: [
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Manufacturing", ar: "التصنيع" },
    ],
    relatedSlugs: ["server-installation", "virtualization", "cloud-services"],
    image: MEDIA.datacenterCore,
  },
  {
    id: "07",
    slug: "cloud-services",
    categoryKey: "Core Infrastructure & Cloud",
    category: { en: "Core Infrastructure & Cloud", ar: "البنية التحتية والحوسبة السحابية" },
    iconName: "Cloud",
    title: { en: "Cloud Services", ar: "الخدمات السحابية" },
    shortDescription: {
      en: "Cloud migration, hosting, and managed services for modern businesses.",
      ar: "الانتقال إلى السحابة والاستضافة والخدمات المُدارة للمؤسسات الحديثة.",
    },
    overview: {
      en: "Hybrid and cloud-ready infrastructure planning, workload migration, and ongoing governance designed to balance agility, security, and local compliance.",
      ar: "تخطيط البنية السحابية والهجينة وترحيل الأنظمة والحوكمة المستمرة لتحقيق التوازن بين المرونة والأمان والامتثال المحلي.",
    },
    capabilities: {
      en: [
        "Hybrid cloud architecture and workload assessment",
        "Seamless email, file, and application cloud migration",
        "Cloud backup, disaster recovery, and continuity planning",
        "Ongoing cloud environment monitoring and cost optimization",
      ],
      ar: [
        "تقييم أحمال العمل وتصميم معمارية السحابة الهجينة",
        "ترحيل سلس للبريد الإلكتروني والملفات والتطبيقات إلى السحابة",
        "النسخ الاحتياطي السحابي وخطط التعافي من الكوارث واستمرارية الأعمال",
        "المراقبة المستمرة للبيئة السحابية وتحسين كفاءة التكاليف",
      ],
    },
    applications: {
      en: [
        "Distributed multi-office enterprises",
        "Remote collaboration and resilient business continuity",
        "Modernizing legacy on-premise workloads",
      ],
      ar: [
        "المؤسسات الموزعة ذات الفروع المتعددة",
        "العمل التعاوني عن بُعد واستمرارية الأعمال المرنة",
        "تحديث الأنظمة التقليدية ونقلها لبيئات مرنة",
      ],
    },
    relevantIndustries: [
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Retail", ar: "التجزئة" },
      { en: "Logistics", ar: "اللوجستيات" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
    ],
    relatedSlugs: ["virtualization", "cyber-security", "it-consulting"],
    image: MEDIA.cloudEnterprise,
  },
  {
    id: "08",
    slug: "virtualization",
    categoryKey: "Core Infrastructure & Cloud",
    category: { en: "Core Infrastructure & Cloud", ar: "البنية التحتية والحوسبة السحابية" },
    iconName: "Layers",
    title: { en: "Virtualization", ar: "المحاكاة الافتراضية" },
    shortDescription: {
      en: "VMware and Hyper-V virtualization to maximize IT resource efficiency.",
      ar: "حلول VMware وHyper-V لتحقيق أقصى كفاءة لموارد تقنية المعلومات.",
    },
    overview: {
      en: "Server and workload consolidation using VMware and Microsoft Hyper-V clusters to reduce hardware footprint, accelerate provisioning, and enable rapid failover.",
      ar: "دمج الخوادم وأحمال العمل باستخدام عنقوديات VMware وMicrosoft Hyper-V لتقليل استهلاك العتاد وتسريع الإطلاق وتمكين التحويل الفوري عند الأعطال.",
    },
    capabilities: {
      en: [
        "VMware vSphere and Microsoft Hyper-V cluster deployment",
        "High-availability failover and live migration configuration",
        "Physical-to-virtual (P2V) server consolidation",
        "Virtual infrastructure backup and snapshot orchestration",
      ],
      ar: [
        "نشر عنقوديات VMware vSphere وMicrosoft Hyper-V عالية التوافر",
        "تكوين التحويل التلقائي والترحيل الحي للأنظمة دون توقف",
        "تحويل الخوادم الفيزيائية إلى افتراضية (P2V) وتوحيد الموارد",
        "أتمتة النسخ الاحتياطي واللقطات للبيئات الافتراضية",
      ],
    },
    applications: {
      en: [
        "Data center consolidation initiatives",
        "Redundant ERP and operational host environments",
        "Rapid test and production workload isolation",
      ],
      ar: [
        "مبادرات دمج وتطوير مراكز البيانات",
        "بيئات استضافة احتياطية لأنظمة ERP والتطبيقات التشغيلية",
        "عزل سريع لبيئات الاختبار والإنتاج",
      ],
    },
    relevantIndustries: [
      { en: "Manufacturing", ar: "التصنيع" },
      { en: "Education", ar: "التعليم" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
    ],
    relatedSlugs: ["server-installation", "storage-solutions", "cloud-services"],
    image: MEDIA.cloudEnterprise,
  },
  {
    id: "09",
    slug: "cyber-security",
    categoryKey: "Cyber Security & Surveillance",
    category: { en: "Cyber Security & Surveillance", ar: "الأمن السيبراني والمراقبة الذكية" },
    iconName: "ShieldCheck",
    title: { en: "Cyber Security", ar: "الأمن السيبراني" },
    shortDescription: {
      en: "Comprehensive security assessments and protection for your digital assets.",
      ar: "تقييمات أمنية شاملة وحماية متقدمة لأصولك وبياناتك الرقمية.",
    },
    overview: {
      en: "Defense-in-depth cyber security architectures combining network segmentation, vulnerability assessments, endpoint governance, and perimeter hardening for critical enterprises.",
      ar: "معماريات دفاع سيبراني متعمّق تجمع بين عزل الشبكات وتقييم الثغرات وحوكمة الأجهزة الطرفية وتحصين المحيط الأمني للمؤسسات الحيوية.",
    },
    capabilities: {
      en: [
        "Infrastructure security assessments and posture audits",
        "Zero-trust network segmentation and VLAN isolation",
        "Endpoint protection and privileged access governance",
        "Security policy enforcement and incident readiness",
      ],
      ar: [
        "تقييمات أمن البنية التحتية وتدقيق جاهزية الحماية",
        "تجزئة الشبكات بمبدأ الثقة الصفرية وعزل نطاقات VLAN",
        "حماية الأجهزة الطرفية وحوكمة صلاحيات الوصول المميزة",
        "تطبيق السياسات الأمنية ورفع الجاهزية للاستجابة للحوادث",
      ],
    },
    applications: {
      en: [
        "Oil & gas critical infrastructure protection",
        "Financial & corporate data governance",
        "Healthcare & government compliance readiness",
      ],
      ar: [
        "حماية البنية التحتية الحساسة لقطاع النفط والغاز",
        "حوكمة وأمن بيانات المؤسسات المالية والشركات",
        "رفع جاهزية الامتثال في القطاعات الصحية والحكومية",
      ],
    },
    relevantIndustries: [
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
    ],
    relatedSlugs: ["firewall-solutions", "network-infrastructure", "it-consulting"],
    image: MEDIA.cybersecurityOps,
  },
  {
    id: "10",
    slug: "firewall-solutions",
    categoryKey: "Cyber Security & Surveillance",
    category: { en: "Cyber Security & Surveillance", ar: "الأمن السيبراني والمراقبة الذكية" },
    iconName: "ShieldAlert",
    title: { en: "Firewall Solutions", ar: "حلول جدران الحماية" },
    shortDescription: {
      en: "Next-generation firewalls to safeguard networks from evolving threats.",
      ar: "جدران حماية من الجيل التالي لحماية الشبكات من التهديدات المتجددة.",
    },
    overview: {
      en: "High-throughput Next-Generation Firewall (NGFW) deployments featuring deep packet inspection, IPS/IDS, encrypted VPN tunnels, and active-passive high availability.",
      ar: "نشر جدران حماية متقدمة (NGFW) عالية الأداء تتضمن الفحص العميق للحزم ومنع التسلل IPS/IDS وأنفاق VPN المشفّرة والتوافر العالي.",
    },
    capabilities: {
      en: [
        "NGFW sizing, deployment, and high-availability clustering",
        "Intrusion prevention (IPS), web filtering, and application control",
        "Site-to-site IPsec and SSL VPN remote access",
        "Traffic logging, rule auditing, and failover testing",
      ],
      ar: [
        "تحجيم ونشر جدران الحماية المتقدمة وتكوين التوافر العالي HA",
        "منع التسلل (IPS) وتصفية المحتوى والتحكم الدقيق بالتطبيقات",
        "ربط المواقع عبر IPsec VPN والوصول الآمن عن بُعد عبر SSL VPN",
        "تسجيل حركة البيانات وتدقيق القواعد واختبار التحويل الاحتياطي",
      ],
    },
    applications: {
      en: [
        "Corporate internet perimeter defense",
        "OT/IT boundary protection in industrial sites",
        "Secure multi-branch VPN interconnectivity",
      ],
      ar: [
        "حماية بوابات الإنترنت للمقرات المؤسسية",
        "حماية الحدود بين شبكات التشغيل OT وتقنية المعلومات IT",
        "الربط الآمن والمشفّر بين الفروع عبر VPN",
      ],
    },
    relevantIndustries: [
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Logistics", ar: "اللوجستيات" },
    ],
    relatedSlugs: ["cyber-security", "network-infrastructure", "amc-support"],
    image: MEDIA.cybersecurityOps,
  },
  {
    id: "11",
    slug: "cctv-surveillance",
    categoryKey: "Cyber Security & Surveillance",
    category: { en: "Cyber Security & Surveillance", ar: "الأمن السيبراني والمراقبة الذكية" },
    iconName: "Video",
    title: { en: "CCTV Surveillance", ar: "أنظمة المراقبة المرئية CCTV" },
    shortDescription: {
      en: "IP-based surveillance systems with remote monitoring and analytics.",
      ar: "أنظمة مراقبة مرئية عبر IP مع قدرات المراقبة عن بُعد والتحليلات الذكية.",
    },
    overview: {
      en: "Enterprise IP video surveillance engineered with high-definition optical coverage, centralized VMS command rooms, redundant NVR storage, and intelligent perimeter analytics.",
      ar: "أنظمة مراقبة مرئية IP مؤسسية بتغطية بصرية عالية الدقة وغرف قيادة مركزية VMS وتخزين NVR احتياطي وتحليلات ذكية للمحيط.",
    },
    capabilities: {
      en: [
        "Indoor, outdoor, thermal, and ANPR IP camera engineering",
        "Centralized Video Management System (VMS) command rooms",
        "Redundant NVR/SAN retention sizing and failover",
        "Remote multi-site viewing and motion/perimeter analytics",
      ],
      ar: [
        "هندسة كاميرات IP الداخلية والخارجية والحرارية وقراءة اللوحات ANPR",
        "غرف تحكم مركزية لأنظمة إدارة الفيديو VMS",
        "تحجيم وحدات التخزين الاحتياطية NVR/SAN وفق مدد الاحتفاظ المطلوبة",
        "المتابعة الآمنة عن بُعد وتحليلات الحركة وحماية المحيط",
      ],
    },
    applications: {
      en: [
        "Hospitals & clinical campuses",
        "Industrial compounds & energy perimeters",
        "Retail chains, warehouses, and corporate facilities",
      ],
      ar: [
        "المستشفيات والمجمعات الصحية",
        "المجمعات الصناعية ومنشآت الطاقة",
        "سلاسل التجزئة والمستودعات والمقرات المؤسسية",
      ],
    },
    relevantIndustries: [
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Retail", ar: "التجزئة" },
      { en: "Logistics", ar: "اللوجستيات" },
    ],
    relatedSlugs: ["access-control-systems", "elv-systems", "storage-solutions"],
    image: MEDIA.cybersecurityOps,
  },
  {
    id: "12",
    slug: "access-control-systems",
    categoryKey: "Cyber Security & Surveillance",
    category: { en: "Cyber Security & Surveillance", ar: "الأمن السيبراني والمراقبة الذكية" },
    iconName: "KeyRound",
    title: { en: "Access Control Systems", ar: "أنظمة التحكم بالدخول" },
    shortDescription: {
      en: "Smart access control for secure entry management across facilities.",
      ar: "أنظمة تحكم ذكية لإدارة الدخول الآمن والمصرح به عبر المرافق.",
    },
    overview: {
      en: "Centralized physical access management integrating RFID, smart card, mobile credentialing, turnstiles, and fire-alarm fail-safe interlocks.",
      ar: "إدارة مركزية للوصول الفيزيائي تدمج تقنيات RFID والبطاقات الذكية والاعتماد عبر الجوال والبوابات الإلكترونية والربط الآمن مع إنذار الحريق.",
    },
    capabilities: {
      en: [
        "Multi-door IP access controllers and smart card readers",
        "Turnstile, barrier gate, and elevator access integration",
        "Fire alarm emergency release and audit-trail reporting",
        "Unified security integration with CCTV and attendance",
      ],
      ar: [
        "وحدات تحكم IP متعددة الأبواب وقارئات البطاقات الذكية",
        "تكامل البوابات الدوارة وحواجز المركبات والتحكم بالمصاعد",
        "التحرير الآلي للطوارئ مع نظام الحريق وتقارير سجل الدخول",
        "تكامل أمني موحّد مع أنظمة المراقبة CCTV والحضور والانصراف",
      ],
    },
    applications: {
      en: [
        "Restricted server rooms & critical zones",
        "Corporate office floors & government buildings",
        "Hospital wings & laboratory facilities",
      ],
      ar: [
        "غرف الخوادم والمناطق المحظورة الحساسة",
        "طوابق المكاتب المؤسسية والمنشآت الحكومية",
        "أجنحة المستشفيات والمختبرات المتخصصة",
      ],
    },
    relevantIndustries: [
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Manufacturing", ar: "التصنيع" },
    ],
    relatedSlugs: ["biometric-attendance", "cctv-surveillance", "elv-systems"],
    image: MEDIA.smartElvCommand,
  },
  {
    id: "13",
    slug: "biometric-attendance",
    categoryKey: "Cyber Security & Surveillance",
    category: { en: "Cyber Security & Surveillance", ar: "الأمن السيبراني والمراقبة الذكية" },
    iconName: "Fingerprint",
    title: { en: "Biometric Attendance", ar: "أنظمة الحضور الحيوي" },
    shortDescription: {
      en: "Fingerprint and facial recognition systems for workforce management.",
      ar: "أنظمة البصمة والتعرف على الوجه لإدارة حضور وانصراف القوى العاملة.",
    },
    overview: {
      en: "Contactless facial recognition and high-speed fingerprint terminals synchronized with enterprise HR and payroll workflows across single or multi-branch workforces.",
      ar: "أجهزة تعرف على الوجه دون تلامس وبصمة عالية السرعة متزامنة مع أنظمة الموارد البشرية والرواتب للمؤسسات ذات الموقع الواحد أو متعددة الفروع.",
    },
    capabilities: {
      en: [
        "Touchless facial recognition and optical fingerprint terminals",
        "Centralized multi-branch attendance synchronization",
        "Shift scheduling, overtime, and HR/ERP export integration",
        "Ruggedized industrial gate terminals",
      ],
      ar: [
        "أجهزة تعرف على الوجه دون تلامس وقارئات بصمة بصرية دقيقة",
        "مزامنة مركزية لبيانات الحضور عبر الفروع المتعددة",
        "إدارة الورديات والعمل الإضافي والتكامل مع أنظمة الموارد البشرية ERP",
        "أجهزة بوابات متينة مخصصة للبيئات الصناعية",
      ],
    },
    applications: {
      en: [
        "Manufacturing & industrial shift operations",
        "Corporate headquarters & branch offices",
        "Educational & healthcare staffing control",
      ],
      ar: [
        "إدارة المناوبات في المصانع والمنشآت الصناعية",
        "المقرات الرئيسية ومكاتب الفروع",
        "إدارة حضور الكوادر التعليمية والصحية",
      ],
    },
    relevantIndustries: [
      { en: "Manufacturing", ar: "التصنيع" },
      { en: "Logistics", ar: "اللوجستيات" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Retail", ar: "التجزئة" },
    ],
    relatedSlugs: ["access-control-systems", "elv-systems", "system-integration"],
    image: MEDIA.wirelessCampus,
  },
  {
    id: "14",
    slug: "ip-telephony",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "PhoneCall",
    title: { en: "IP Telephony", ar: "الاتصالات الهاتفية IP" },
    shortDescription: {
      en: "VoIP and unified communication solutions for modern workplaces.",
      ar: "حلول VoIP والاتصالات الموحدة لبيئات العمل الحديثة.",
    },
    overview: {
      en: "Enterprise IP-PBX, SIP trunking, and unified communications architectures providing crystal-clear voice routing, call center queuing, and multi-office extension mobility.",
      ar: "مقاسم IP-PBX المؤسسية وخطوط SIP والاتصالات الموحدة التي توفر جودة صوت فائقة وإدارة مراكز الاتصال ومرونة التحويلات بين الفروع.",
    },
    capabilities: {
      en: [
        "On-premise and cloud IP-PBX deployment",
        "SIP trunk integration and multi-branch extension dialing",
        "IVR auto-attendant, call recording, and contact center routing",
        "PoE desk phones, softphones, and intercom integration",
      ],
      ar: [
        "نشر مقاسم IP-PBX الداخلية والسحابية",
        "تكامل خطوط SIP والاتصال الداخلي المباشر بين الفروع",
        "الرد الآلي IVR وتسجيل المكالمات وتوجيه مراكز الخدمة",
        "هواتف مكتبية PoE وتطبيقات Softphone وتكامل الاتصال الداخلي",
      ],
    },
    applications: {
      en: [
        "Corporate headquarters & customer service desks",
        "Hospitality & healthcare communications",
        "Multi-branch retail and logistics operations",
      ],
      ar: [
        "المقرات المؤسسية ومراكز خدمة العملاء",
        "اتصالات قطاعات الضيافة والرعاية الصحية",
        "عمليات التجزئة واللوجستيات متعددة الفروع",
      ],
    },
    relevantIndustries: [
      { en: "Hospitality", ar: "الضيافة" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
    ],
    relatedSlugs: ["video-conferencing", "network-infrastructure", "elv-systems"],
    image: MEDIA.smartElvCommand,
  },
  {
    id: "15",
    slug: "video-conferencing",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "MonitorPlay",
    title: { en: "Video Conferencing", ar: "أنظمة المؤتمرات المرئية" },
    shortDescription: {
      en: "Professional AV and conferencing systems for seamless collaboration.",
      ar: "أنظمة سمعية وبصرية ومؤتمرات مرئية احترافية لتعاون مؤسسي سلس.",
    },
    overview: {
      en: "Boardroom and executive meeting space AV engineering uniting acoustic clarity, 4K wide-angle tracking optics, wireless presentation, and room scheduling panels.",
      ar: "هندسة الأنظمة السمعية والبصرية لقاعات الاجتماعات التنفيذية بوضوح صوتي فائق وكاميرات تتبع 4K وعرض لاسلكي ولوحات حجز القاعات الذكية.",
    },
    capabilities: {
      en: [
        "Executive boardroom AV design and acoustic calibration",
        "4K PTZ auto-framing cameras and ceiling beamforming mics",
        "Interactive displays, digital signage, and wireless sharing",
        "Microsoft Teams, Zoom, and SIP room integration",
      ],
      ar: [
        "تصميم وتجهيز الأنظمة السمعية والبصرية ومعايرة الصوتيات للقاعات",
        "كاميرات 4K PTZ بالتأطير التلقائي وميكروفونات سقفية موجهة",
        "شاشات تفاعلية ولافتات رقمية ومشاركة محتوى لاسلكية",
        "تكامل كامل مع Microsoft Teams وZoom ومعايير SIP",
      ],
    },
    applications: {
      en: [
        "Executive boardrooms & command centers",
        "University lecture halls & hybrid classrooms",
        "Multi-region corporate collaboration hubs",
      ],
      ar: [
        "قاعات مجالس الإدارة وغرف القيادة",
        "مدرجات الجامعات والقاعات التعليمية الهجينة",
        "مراكز التعاون المؤسسي بين المناطق",
      ],
    },
    relevantIndustries: [
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Education", ar: "التعليم" },
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
    ],
    relatedSlugs: ["ip-telephony", "elv-systems", "enterprise-wifi-solutions"],
    image: MEDIA.smartElvCommand,
  },
  {
    id: "16",
    slug: "elv-systems",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "Building2",
    title: { en: "ELV Systems", ar: "أنظمة التيار الخفيف ELV" },
    shortDescription: {
      en: "Extra low voltage systems including PA, BMS, and smart facility tech.",
      ar: "أنظمة التيار الخفيف المتكاملة بما يشمل النداء العام وBMS والتقنيات الذكية.",
    },
    overview: {
      en: "Turnkey Extra Low Voltage (ELV) engineering unifying public address, building management integration, structured cabling, physical security, and intelligent facility controls.",
      ar: "هندسة متكاملة لأنظمة التيار الخفيف (ELV) توحّد أنظمة النداء العام وتكامل إدارة المرافق BMS والكوابل الهيكلية والأمن الفيزيائي والتحكم الذكي.",
    },
    capabilities: {
      en: [
        "Public Address (PA) and Voice Evacuation systems",
        "Building Management System (BMS) and smart lighting integration",
        "IPTV / SMATV distribution and automated gate barriers",
        "Technical coordination, system schematics, and commissioning",
      ],
      ar: [
        "أنظمة النداء العام (PA) والإخلاء الصوتي للطوارئ",
        "تكامل أنظمة إدارة المرافق (BMS) والإضاءة الذكية",
        "توزيع IPTV/SMATV وحواجز المركبات الآلية",
        "التنسيق الفني والمخططات التفصيلية والاختبار والتشغيل الكامل",
      ],
    },
    applications: {
      en: [
        "Corporate towers & smart workplaces",
        "Hospitality properties & retail chains",
        "Hospitals, campuses, and government complexes",
      ],
      ar: [
        "المقرات المؤسسية وبيئات العمل الذكية",
        "مرافق الضيافة وسلاسل التجزئة",
        "المستشفيات والمجمعات التعليمية والحكومية",
      ],
    },
    relevantIndustries: [
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Hospitality", ar: "الضيافة" },
      { en: "Retail", ar: "التجزئة" },
      { en: "Healthcare", ar: "الرعاية الصحية" },
    ],
    relatedSlugs: ["cctv-surveillance", "access-control-systems", "structured-cabling"],
    image: MEDIA.smartElvCommand,
  },
  {
    id: "17",
    slug: "amc-support",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "Wrench",
    title: { en: "AMC Support", ar: "عقود الصيانة السنوية AMC" },
    shortDescription: {
      en: "Annual maintenance contracts for uninterrupted system performance.",
      ar: "عقود صيانة سنوية ملتزمة باتفاقيات مستوى الخدمة لأداء مستقر دون انقطاع.",
    },
    overview: {
      en: "Structured Annual Maintenance Contracts (AMC) backed by preventive site inspections, SLA-bound emergency response, and hardware health diagnostics across Saudi Arabia.",
      ar: "عقود صيانة سنوية منظمة مدعومة بزيارات فحص وقائي دورية واستجابة طارئة وفق اتفاقيات مستوى الخدمة وتشخيص استباقي لصحة الأنظمة في أنحاء المملكة.",
    },
    capabilities: {
      en: [
        "Scheduled preventive maintenance and firmware governance",
        "Priority SLA response for network, security, and ELV faults",
        "Spares management and rapid hardware replacement support",
        "Quarterly operational health and incident reporting",
      ],
      ar: [
        "صيانة وقائية مجدولة وإدارة تحديثات الأنظمة والبرمجيات الثابتة",
        "استجابة ذات أولوية وفق SLA لأعطال الشبكات والأمن وأنظمة ELV",
        "إدارة قطع الغيار والدعم السريع لاستبدال الأجهزة",
        "تقارير ربع سنوية شاملة لحالة الأنظمة والحوادث التشغيلية",
      ],
    },
    applications: {
      en: [
        "24/7 healthcare & hospitality facilities",
        "Multi-branch retail and corporate offices",
        "Industrial plants requiring guaranteed uptime",
      ],
      ar: [
        "مرافق الرعاية الصحية والضيافة العاملة على مدار الساعة",
        "فروع التجزئة والمكاتب المؤسسية المتعددة",
        "المنشآت الصناعية التي تتطلب استمرارية تشغيل مضمونة",
      ],
    },
    relevantIndustries: [
      { en: "Healthcare", ar: "الرعاية الصحية" },
      { en: "Retail", ar: "التجزئة" },
      { en: "Hospitality", ar: "الضيافة" },
      { en: "Manufacturing", ar: "التصنيع" },
    ],
    relatedSlugs: ["annual-maintenance", "network-infrastructure", "cctv-surveillance"],
    image: MEDIA.networkSwitches,
  },
  {
    id: "18",
    slug: "it-consulting",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "Compass",
    title: { en: "IT Consulting", ar: "استشارات تقنية المعلومات" },
    shortDescription: {
      en: "Strategic IT planning and advisory services tailored to your goals.",
      ar: "تخطيط تقني استراتيجي وخدمات استشارية مصممة لتحقيق أهداف مؤسستك.",
    },
    overview: {
      en: "Technical architecture advisory, infrastructure audits, bill-of-quantities (BOQ) engineering, and digital modernization roadmaps grounded in real-world deployment experience.",
      ar: "استشارات المعمارية التقنية وتدقيق البنية التحتية وإعداد جداول الكميات (BOQ) وخرائط طريق التحديث الرقمي المستندة إلى خبرة تنفيذية عملية.",
    },
    capabilities: {
      en: [
        "Infrastructure readiness and gap assessments",
        "RFP / BOQ specification and vendor-neutral architecture design",
        "IT & ELV master planning for enterprise expansions",
        "Budget optimization and phased rollout roadmaps",
      ],
      ar: [
        "تقييم جاهزية البنية التحتية وتحليل الفجوات التقنية",
        "إعداد مواصفات طلبات العروض وجداول الكميات بتصميم محايد",
        "التخطيط الرئيسي لأنظمة تقنية المعلومات وELV لتوسعات المؤسسات",
        "تحسين الميزانيات التقنية ووضع خرائط تنفيذ مرحلية واضحة",
      ],
    },
    applications: {
      en: [
        "New commercial & industrial technology planning",
        "Legacy infrastructure modernization",
        "Multi-site expansion standardization",
      ],
      ar: [
        "تخطيط التقنية للمنشآت التجارية والصناعية الجديدة",
        "تحديث البنية التحتية التقليدية",
        "توحيد المعايير التقنية لتوسع الفروع والمواقع",
      ],
    },
    relevantIndustries: [
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Financial Institutions", ar: "المؤسسات المالية" },
    ],
    relatedSlugs: ["system-integration", "cloud-services", "cyber-security"],
    image: MEDIA.cloudEnterprise,
  },
  {
    id: "19",
    slug: "system-integration",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "GitMerge",
    title: { en: "System Integration", ar: "تكامل الأنظمة التقنية" },
    shortDescription: {
      en: "Unified integration of diverse technology platforms and systems.",
      ar: "دمج وتوحيد المنصات والأنظمة التقنية المتنوعة في بيئة واحدة متجانسة.",
    },
    overview: {
      en: "Cohesive cross-platform engineering bridging core networking, physical security, cloud compute, unified communications, and smart facility controls into one manageable ecosystem.",
      ar: "هندسة تكامل مترابطة تجمع شبكات النواة والأمن الفيزيائي والحوسبة السحابية والاتصالات الموحدة وأنظمة التحكم الذكي في منظومة واحدة سهلة الإدارة.",
    },
    capabilities: {
      en: [
        "Cross-system API, SNMP, and IP interoperability engineering",
        "Unified command-and-control dashboard integration",
        "Multi-vendor network, security, and AV commissioning",
        "End-to-end User Acceptance Testing (UAT) and handover",
      ],
      ar: [
        "هندسة التوافق والترابط بين الأنظمة عبر API وSNMP وبروتوكولات IP",
        "تكامل لوحات القيادة والتحكم الموحدة للمنشآت",
        "تشغيل ومواءمة أنظمة الشبكات والأمن والصوتيات من عدة مصنّعين",
        "اختبارات القبول النهائية (UAT) والتسليم الموثّق بالكامل",
      ],
    },
    applications: {
      en: [
        "Smart campuses & integrated control centers",
        "Enterprise headquarters relocations",
        "Industrial facility digital unification",
      ],
      ar: [
        "الحرم الذكي ومراكز القيادة والتحكم المتكاملة",
        "نقل وتحديث البنية التقنية للمقرات الرئيسية",
        "التوحيد الرقمي لأنظمة المنشآت الصناعية",
      ],
    },
    relevantIndustries: [
      { en: "Government", ar: "القطاع الحكومي" },
      { en: "Oil & Gas", ar: "النفط والغاز" },
      { en: "Education", ar: "التعليم" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
    ],
    relatedSlugs: ["elv-systems", "it-consulting", "network-infrastructure"],
    image: MEDIA.heroNetwork,
  },
  {
    id: "20",
    slug: "annual-maintenance",
    categoryKey: "Smart ELV & Managed Support",
    category: { en: "Smart ELV & Managed Support", ar: "أنظمة ELV الذكية والدعم المُدار" },
    iconName: "ShieldCheck",
    title: { en: "Annual Maintenance", ar: "الصيانة السنوية والدعم الاستباقي" },
    shortDescription: {
      en: "Proactive maintenance and support to ensure long-term reliability.",
      ar: "صيانة استباقية ودعم هندسي مستمر لضمان استدامة الأنظمة على المدى الطويل.",
    },
    overview: {
      en: "Continuous lifecycle stewardship of IT, security, and structured infrastructure systems through proactive diagnostics, backup verification, and scheduled engineering visits.",
      ar: "رعاية مستمرة لدورة حياة أنظمة تقنية المعلومات والأمن والبنية التحتية عبر التشخيص الاستباقي والتحقق من النسخ الاحتياطي والزيارات الهندسية المجدولة.",
    },
    capabilities: {
      en: [
        "Continuous system monitoring and health verification",
        "Regular patch management, backup testing, and log review",
        "On-site and remote engineering escalation",
        "Comprehensive asset register and lifecycle planning",
      ],
      ar: [
        "مراقبة مستمرة للأنظمة والتحقق الدوري من سلامة التشغيل",
        "إدارة التحديثات الأمنية واختبار النسخ الاحتياطي ومراجعة السجلات",
        "تصعيد هندسي فوري للدعم عن بُعد والزيارات الميدانية",
        "سجل شامل للأصول التقنية وتخطيط دورة التحديث والتجديد",
      ],
    },
    applications: {
      en: [
        "Long-term enterprise infrastructure stewardship",
        "Critical security and surveillance continuity",
        "Multi-year facility operations support",
      ],
      ar: [
        "الاستدامة طويلة الأمد للبنية التحتية المؤسسية",
        "استمرارية أنظمة الأمن والمراقبة الحيوية",
        "دعم عمليات المرافق ضمن اتفاقيات متعددة السنوات",
      ],
    },
    relevantIndustries: [
      { en: "Manufacturing", ar: "التصنيع" },
      { en: "Logistics", ar: "اللوجستيات" },
      { en: "Commercial Enterprises", ar: "المؤسسات التجارية" },
      { en: "Education", ar: "التعليم" },
    ],
    relatedSlugs: ["amc-support", "server-installation", "cyber-security"],
    image: MEDIA.datacenterCore,
  },
];

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug);
}
