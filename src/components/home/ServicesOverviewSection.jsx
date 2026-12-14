import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DirectionalArrow, Reveal, SectionHeader } from "../MotionPrimitives";
import ServiceIcon from "../ServiceIcon";
import { SERVICE_CATEGORIES, SERVICES } from "../../data/services";
import { useLanguage } from "../../context/LanguageContext";
import { EASE_TECH } from "../../utils/motion";

const DISCIPLINES = SERVICE_CATEGORIES.filter((c) => c.key !== "All");

function ServicesOverviewSection() {
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeKey, setActiveKey] = useState(DISCIPLINES[0].key);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.key === activeKey) || DISCIPLINES[0];
  const activeServices = SERVICES.filter((s) => s.categoryKey === activeDiscipline.key);

  return (
    <section className="tech-grid-light bg-[#F4F7FB] py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Asymmetric Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index={t("home.services.index")}
            eyebrow={t("home.services.eyebrow")}
            title={t("home.services.title")}
            description={t("home.services.description")}
          />

          <Reveal delay={0.12} className="shrink-0">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#0066D6]"
            >
              {t("home.services.viewAll")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Interactive Split-Stage Editorial Explorer (No Repeated Card Grids) */}
        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left: Numbered Interactive Discipline Index */}
          <div className="lg:col-span-5">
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
                    className={`group flex w-full items-start gap-5 py-6 text-start transition-all ${
                      isSelected
                        ? "bg-white px-5 shadow-[0_12px_36px_-22px_rgba(6,13,26,0.22)]"
                        : "px-2 hover:bg-white/60"
                    }`}
                  >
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

          {/* Right: Live Visual Stage + Individual Capability Links */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiscipline.key}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: EASE_TECH }}
                className="bg-white shadow-[0_24px_60px_-28px_rgba(6,13,26,0.18)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060D1A]">
                  <img
                    src={activeDiscipline.image}
                    alt={pick(activeDiscipline)}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/90 via-[#060D1A]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
                      {activeServices.length} {t("home.services.capabilitiesCount")}
                    </span>
                    <h3 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                      {pick(activeDiscipline)}
                    </h3>
                  </div>
                </div>

                {/* Editorial Hairline List of Services inside this Discipline */}
                <div className="divide-y divide-[#EAF0F7] px-6 py-3 sm:px-8">
                  {activeServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-[#F4F7FB] text-[#0066D6] transition-colors group-hover:bg-[#0066D6] group-hover:text-white">
                          <ServiceIcon name={svc.iconName} className="h-4 w-4" />
                        </span>
                        <div>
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
