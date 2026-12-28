import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { DirectionalArrow, Reveal, SectionHeader } from "../MotionPrimitives";
import { INDUSTRIES } from "../../data/industries";
import { useLanguage } from "../../context/LanguageContext";
import { EASE_TECH } from "../../utils/motion";

function IndustriesOverviewSection() {
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeIndustry = INDUSTRIES[activeIndex] || INDUSTRIES[0];

  return (
    <section className="bg-[#F4F7FB] py-14 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeader
            index={t("home.industries.index")}
            eyebrow={t("home.industries.eyebrow")}
            title={t("home.industries.title")}
            description={t("home.industries.description")}
          />

          <Reveal delay={0.1} className="shrink-0">
            <Link
              to="/industries"
              className="group inline-flex min-h-[44px] items-center gap-2.5 border-b-2 border-[#0B192E] pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
            >
              {t("home.industries.viewAll")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Mobile Interactive Visual Accordion + Desktop Sticky Stage */}
        <div className="mt-10 grid items-start gap-10 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ul className="divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
              {INDUSTRIES.map((ind, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={ind.slug}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-expanded={isSelected}
                      className={`touch-press group flex w-full items-center justify-between gap-3 py-4 text-start transition-all sm:gap-4 sm:py-5 ${
                        isSelected
                          ? "bg-white px-4 shadow-[0_8px_24px_-16px_rgba(6,13,26,0.16)] sm:px-5"
                          : "px-1 hover:bg-white/60"
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5 sm:gap-6">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors ${
                            isSelected ? "font-semibold text-[#0066D6]" : "text-slate-400"
                          }`}
                        >
                          {ind.id}
                        </span>
                        <span
                          className={`text-base font-semibold transition-colors sm:text-xl ${
                            isSelected
                              ? "text-[#0B192E]"
                              : "text-[#0F172A]/75 group-hover:text-[#0B192E]"
                          }`}
                        >
                          {pick(ind.name)}
                        </span>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 lg:hidden ${
                          isSelected ? "rotate-180 text-[#0066D6]" : "text-slate-400"
                        }`}
                      />
                      <DirectionalArrow
                        variant="right"
                        className={`hidden h-4 w-4 shrink-0 transition-all lg:block ${
                          isSelected
                            ? "text-[#0066D6]"
                            : "text-slate-300 group-hover:text-slate-500"
                        }`}
                      />
                    </button>

                    {/* Mobile Rich Visual Preview Inside Expanded Row */}
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE_TECH }}
                          className="overflow-hidden bg-white lg:hidden"
                        >
                          <div className="px-4 pb-5 pt-1">
                            <div className="aspect-[16/9] w-full overflow-hidden bg-[#060D1A]">
                              <img
                                src={ind.image}
                                alt={pick(ind.name)}
                                className="h-full w-full object-cover object-center"
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                            <p className="mt-3.5 text-sm leading-relaxed text-[#475569]">
                              {pick(ind.summary)}
                            </p>
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {ind.keyNeeds.map((need) => (
                                <span
                                  key={need.en}
                                  className="border border-[#DCE4EE] bg-[#F4F7FB] px-2.5 py-1 text-[11px] font-medium text-[#0B192E]"
                                >
                                  {pick(need)}
                                </span>
                              ))}
                            </div>
                            <Link
                              to={`/contact?industry=${encodeURIComponent(ind.name.en)}`}
                              className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0066D6]"
                            >
                              {t("industriesPage.discussSector")}
                              <DirectionalArrow variant="right" className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sticky Editorial Photography Preview Stage (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_TECH }}
                className="overflow-hidden bg-[#0B192E] text-white"
              >
                <div className="sinets-beam w-full" />
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeIndustry.image}
                    alt={pick(activeIndustry.name)}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192E] via-[#0B192E]/30 to-transparent" />
                  <span className="absolute start-6 bottom-4 font-mono text-xs uppercase tracking-[0.2em] text-[#14C8B8]">
                    {activeIndustry.id} / 10
                  </span>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-white">
                    {pick(activeIndustry.name)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {pick(activeIndustry.summary)}
                  </p>

                  <div className="mt-6 border-t border-white/12 pt-5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#14C8B8]">
                      {t("home.industries.keyFocus")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeIndustry.keyNeeds.map((need) => (
                        <span
                          key={need.en}
                          className="border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-200"
                        >
                          {pick(need)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IndustriesOverviewSection;
