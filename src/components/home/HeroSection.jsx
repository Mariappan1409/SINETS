import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { DirectionalArrow } from "../MotionPrimitives";
import { MEDIA } from "../../data/media";
import { COMPANY } from "../../data/company";
import { useLanguage } from "../../context/LanguageContext";
import { EASE_TECH } from "../../utils/motion";

function HeroSection() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { t, isRTL } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#060D1A] pt-28 pb-8 text-white"
    >
      {/* Bespoke Optical Fiber & Anodized Server Blade Background with Subtle Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={MEDIA.heroNetwork}
          alt=""
          className={`h-full w-full object-cover object-center ${
            isRTL ? "-scale-x-100" : ""
          }`}
          fetchPriority="high"
        />
        {/* Directional dark editorial veil keeping typography crystal clear on the start side */}
        <div
          className={`absolute inset-0 ${
            isRTL
              ? "bg-gradient-to-l from-[#060D1A]/95 via-[#060D1A]/75 to-[#060D1A]/20"
              : "bg-gradient-to-r from-[#060D1A]/95 via-[#060D1A]/75 to-[#060D1A]/20"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-[#060D1A]/50" />
      </motion.div>

      {/* Precision Optical Hairline Grid */}
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Ambient Brand Glow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 end-1/4 h-[380px] w-[380px] rounded-full bg-[#0066D6]/15 blur-[130px]"
      />

      {/* Main Editorial Hero Composition */}
      <div className="relative mx-auto my-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_TECH }}
            className="mb-7 inline-flex items-center gap-3"
          >
            <span className="h-[2px] w-10 bg-gradient-to-r from-[#0066D6] to-[#14C8B8]" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("hero.eyebrow")}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: EASE_TECH }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06] rtl:leading-[1.22]"
          >
            <span className="block">{t("hero.headlineLine1")}</span>
            <span className="mt-1.5 block bg-gradient-to-r from-[#1AA3FF] via-[#67E8F9] to-[#14C8B8] bg-clip-text pb-1 font-light text-transparent">
              {t("hero.headlineLine2")}
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: EASE_TECH }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-[1.125rem]"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.28, ease: EASE_TECH }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 rounded-[3px] bg-[#0066D6] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#1AA3FF] hover:text-[#060D1A]"
            >
              {t("hero.primaryCta")}
              <DirectionalArrow
                variant="up-right"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              to="/contact?intent=consultation"
              className="inline-flex items-center gap-3 rounded-[3px] border border-white/25 bg-white/[0.04] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-[#14C8B8] hover:bg-white/[0.09]"
            >
              {t("hero.secondaryCta")}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Open Architectural Telemetry Strip (No Heavy Boxes) */}
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 border-t border-white/12 pt-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          <div className="flex items-center gap-3 lg:col-span-4">
            <span className="h-2 w-2 rounded-full bg-[#14C8B8]" />
            <div>
              <p className="text-xs font-semibold text-white">{t("hero.statusTag")}</p>
              <p className="font-mono text-[11px] text-slate-400" dir="ltr">
                {COMPANY.headquarters.coordinates}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-8 lg:col-span-5 lg:border-s lg:border-white/12 lg:ps-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#14C8B8]">
                {t("hero.disciplinesLabel")}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {t("hero.disciplinesValue")}
              </p>
            </div>
            <div className="h-7 w-px bg-white/12" aria-hidden="true" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#14C8B8]">
                {t("hero.sectorsLabel")}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {t("hero.sectorsValue")}
              </p>
            </div>
          </div>

          <div className="flex items-center sm:justify-end lg:col-span-3">
            <a
              href="#company-intro"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300 transition-colors hover:text-[#14C8B8]"
            >
              {t("hero.scrollCue")}
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-[#14C8B8]" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
