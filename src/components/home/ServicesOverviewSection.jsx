import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DirectionalArrow, Reveal, SectionHeader } from "../MotionPrimitives";
import ServiceIcon from "../ServiceIcon";
import { SERVICE_CATEGORIES, SERVICES } from "../../data/services";
import { useLanguage } from "../../context/LanguageContext";
import { EASE_TECH } from "../../utils/motion";

const DISCIPLINES = SERVICE_CATEGORIES.filter((c) => c.key !== "All");

const ACCENT_GRADIENTS = [
  "from-[#0066D6] to-[#1AA3FF]",
  "from-[#0A7AE8] to-[#22D3EE]",
  "from-[#0D9488] to-[#14C8B8]",
  "from-[#0066D6] to-[#7C3AED]",
];

function ServicesOverviewSection() {
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeKey, setActiveKey] = useState(DISCIPLINES[0].key);

  const activeIndex = Math.max(
    0,
    DISCIPLINES.findIndex((d) => d.key === activeKey)
  );
  const activeDiscipline = DISCIPLINES[activeIndex] || DISCIPLINES[0];
  const activeServices = SERVICES.filter((s) => s.categoryKey === activeDiscipline.key);

  return (
    <section className="tech-grid-light bg-[#F4F7FB] py-14 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeader
            index={t("home.services.index")}
            eyebrow={t("home.services.eyebrow")}
            title={t("home.services.title")}
            description={t("home.services.description")}
          />

          <Reveal delay={0.1} className="shrink-0">
            <Link
              to="/services"
              className="touch-press group inline-flex min-h-[44px] items-center gap-2.5 rounded-[3px] bg-[#0B192E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#0066D6] sm:px-6 sm:py-3.5"
            >
              {t("home.services.viewAll")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Mobile-First Instant Interactive Pill Tabs (< lg) — Zero Scroll-Hunting */}
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {DISCIPLINES.map((disc, idx) => {
            const isSelected = disc.key === activeDiscipline.key;
            return (
              <button
                key={disc.key}
                type="button"
                onClick={() => setActiveKey(disc.key)}
                className={`touch-press relative shrink-0 rounded-[3px] px-4 py-2.5 text-start transition-all ${
                  isSelected
                    ? "bg-[#0B192E] text-white shadow-sm"
                    : "border border-[#DCE4EE] bg-white text-[#475569]"
                }`}
              >
                <span
                  className={`me-2 font-mono text-[10.5px] font-semibold ${
                    isSelected ? "text-[#14C8B8]" : "text-[#0066D6]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-xs font-semibold whitespace-nowrap">
                  {pick(disc)}
                </span>
                {isSelected && (
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r ${ACCENT_GRADIENTS[idx]}`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Responsive Split-Stage Explorer */}
        <div className="mt-4 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Numbered Interactive Discipline Index */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
              {DISCIPLINES.map((disc, idx) => {
                const isSelected = disc.key === activeDiscipline.key;
                const count = SERVICES.filter((s) => s.categoryKey === disc.key).length;

                return (
                  <button
                    key={disc.key}
                    type="button"
                    onClick={() => setActiveKey(disc.key)}
                    onMouseEnter={() => setActiveKey(disc.key)}
                    className={`group relative flex w-full items-start gap-5 py-6 text-start transition-all ${
                      isSelected
                        ? "bg-white px-5 shadow-[0_14px_38px_-22px_rgba(6,13,26,0.22)]"
                        : "px-2 hover:bg-white/60"
                    }`}
                  >
                    {isSelected && (
                      <span
                        className={`absolute inset-y-0 start-0 w-[3px] bg-gradient-to-b ${ACCENT_GRADIENTS[idx]}`}
                      />
                    )}
                    <span
                      className={`mt-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isSelected ? "text-[#0066D6]" : "text-slate-400"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className={`text-lg font-semibold transition-colors sm:text-xl ${
                            isSelected
                              ? "text-[#0B192E]"
                              : "text-[#0F172A]/75 group-hover:text-[#0B192E]"
                          }`}
                        >
                          {pick(disc)}
                        </h3>
                        <span className="font-mono text-[11px] text-[#0D9488] tabular-nums">
                          {count} {t("home.services.capabilitiesCount")}
                        </span>
                      </div>

                      <p
                        className={`mt-2 text-sm leading-relaxed transition-colors ${
                          isSelected ? "text-[#475569]" : "text-slate-500"
                        }`}
                      >
                        {pick(disc.tagline)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Visual Stage + Individual Capability Links (Immediate on Mobile & Desktop) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiscipline.key}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_TECH }}
                className="overflow-hidden bg-white shadow-[0_24px_60px_-28px_rgba(6,13,26,0.18)]"
              >
                <div
                  className={`h-[3px] w-full bg-gradient-to-r ${
                    ACCENT_GRADIENTS[activeIndex % ACCENT_GRADIENTS.length]
                  }`}
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060D1A] sm:aspect-[16/9]">
                  <img
                    src={activeDiscipline.image}
                    alt={pick(activeDiscipline)}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/92 via-[#060D1A]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#14C8B8]">
                      0{activeIndex + 1} &middot; {activeServices.length}{" "}
                      {t("home.services.capabilitiesCount")}
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-white sm:text-3xl">
                      {pick(activeDiscipline)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 lg:hidden">
                      {pick(activeDiscipline.tagline)}
                    </p>
                  </div>
                </div>

                {/* Hairline Capability List */}
                <div className="divide-y divide-[#EAF0F7] px-4 py-2 sm:px-8 sm:py-3">
                  {activeServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className="touch-press group flex items-center justify-between gap-3 py-3.5 transition-colors sm:gap-4 sm:py-4"
                    >
                      <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-[#F4F7FB] text-[#0066D6] transition-colors group-hover:bg-[#0066D6] group-hover:text-white">
                          <ServiceIcon name={svc.iconName} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#0066D6] sm:text-base">
                            {pick(svc.title)}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                            {pick(svc.shortDescription)}
                          </p>
                        </div>
                      </div>

                      <DirectionalArrow
                        variant="up-right"
                        className="h-4 w-4 shrink-0 text-slate-400 transition-all group-hover:text-[#0066D6]"
                      />
                    </Link>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesOverviewSection;
