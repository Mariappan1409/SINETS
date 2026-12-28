import { useEffect, useRef, useState } from "react";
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
  const [enableParallax, setEnableParallax] = useState(false);

  // Only enable scroll-linked parallax on desktop hover-capable devices for silky mobile FPS
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#060D1A] pt-24 pb-6 text-white sm:pt-28 sm:pb-8"
    >
      {/* Bespoke WebP Optical Fiber & Server Blade Visual */}
      <motion.div
        aria-hidden="true"
        style={!prefersReduced && enableParallax ? { y: bgY, scale: bgScale } : undefined}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={MEDIA.heroNetwork}
          alt=""
          className={`h-full w-full object-cover object-center opacity-85 sm:opacity-100 ${
            isRTL ? "-scale-x-100" : ""
          }`}
          fetchPriority="high"
        />
        <div
          className={`absolute inset-0 ${
            isRTL
              ? "bg-gradient-to-l from-[#060D1A]/96 via-[#060D1A]/82 to-[#060D1A]/40 sm:via-[#060D1A]/75 sm:to-[#060D1A]/20"
              : "bg-gradient-to-r from-[#060D1A]/96 via-[#060D1A]/82 to-[#060D1A]/40 sm:via-[#060D1A]/75 sm:to-[#060D1A]/20"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-[#060D1A]/55" />
      </motion.div>

      {/* Precision Optical Hairline Grid */}
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-55"
      />

      {/* Lightweight GPU-Friendly Colorful Technology Radial Orbs (Zero expensive mobile blur filters) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.6, 0.9, 0.6], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="tech-orb-blue pointer-events-none absolute -top-20 end-[-15%] h-[320px] w-[320px] rounded-full sm:h-[480px] sm:w-[480px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.45, 0.78, 0.45], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="tech-orb-teal-violet pointer-events-none absolute bottom-12 start-[-18%] h-[280px] w-[280px] rounded-full sm:h-[420px] sm:w-[420px]"
      />

      {/* Main Mobile-First Editorial Hero Content */}
      <div className="relative mx-auto my-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-12 lg:px-10">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_TECH }}
            className="mb-5 inline-flex max-w-full items-center gap-2.5 sm:mb-7 sm:gap-3"
          >
            <span className="h-[2px] w-7 shrink-0 bg-gradient-to-r from-[#0066D6] via-[#14C8B8] to-[#7C3AED] sm:w-10" />
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#14C8B8] sm:text-xs sm:tracking-[0.2em]">
              {t("hero.eyebrow")}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE_TECH }}
            className="text-[2.15rem] leading-[1.08] font-semibold tracking-tight text-white min-[375px]:text-[2.5rem] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06] rtl:leading-[1.24]"
          >
            <span className="block">{t("hero.headlineLine1")}</span>
            <span className="mt-1.5 block bg-gradient-to-r from-[#1AA3FF] via-[#22D3EE] to-[#14C8B8] bg-clip-text pb-1 font-light text-transparent">
              {t("hero.headlineLine2")}
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_TECH }}
            className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:mt-7 sm:text-lg lg:text-[1.125rem]"
          >
            {t("hero.description")}
          </motion.p>

          {/* Mobile-First Full-Width Tactile CTAs -> Inline on sm+ */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE_TECH }}
            className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Link
              to="/services"
              className="btn-tech-primary group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[3px] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white sm:w-auto sm:px-7 sm:py-4"
            >
              <span>{t("hero.primaryCta")}</span>
              <DirectionalArrow
                variant="up-right"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              to="/contact?intent=consultation"
              className="touch-press inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[3px] border border-white/22 bg-white/[0.05] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:border-[#14C8B8] hover:bg-white/[0.1] sm:w-auto sm:px-7 sm:py-4"
            >
              {t("hero.secondaryCta")}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Open Telemetry Strip — Purpose-Built Mobile 2-Col + Desktop 12-Col */}
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="sinets-beam mb-5 opacity-75" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="flex items-center gap-3 lg:col-span-4">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#14C8B8] shadow-[0_0_10px_#14C8B8]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{t("hero.statusTag")}</p>
              <p className="font-mono text-[10.5px] text-slate-400" dir="ltr">
                {COMPANY.headquarters.coordinates}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-3.5 sm:border-t-0 sm:pt-0 lg:col-span-5 lg:flex lg:items-center lg:gap-8 lg:border-s lg:border-white/12 lg:ps-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#14C8B8]">
                {t("hero.disciplinesLabel")}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {t("hero.disciplinesValue")}
              </p>
            </div>
            <div className="hidden h-7 w-px bg-white/12 lg:block" aria-hidden="true" />
            <div className="border-s border-white/10 ps-4 lg:border-s-0 lg:ps-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1AA3FF]">
                {t("hero.sectorsLabel")}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {t("hero.sectorsValue")}
              </p>
            </div>
          </div>

          <div className="hidden items-center justify-end lg:col-span-3 lg:flex">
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
