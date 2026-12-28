import { motion, useReducedMotion } from "framer-motion";
import Breadcrumbs from "./Breadcrumbs";
import { EASE_TECH } from "../utils/motion";

function PageHero({ eyebrow, title, description, image, breadcrumbs = [], meta }) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#060D1A] pt-24 pb-11 text-white sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-24">
      {image && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover object-center opacity-28"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D1A] via-[#060D1A]/88 to-[#0B192E]/70 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-[#060D1A]/40" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="tech-orb-blue pointer-events-none absolute -top-24 end-[-15%] h-[280px] w-[280px] rounded-full opacity-75 sm:h-[380px] sm:w-[380px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={breadcrumbs} dark />

        <div className="grid items-end gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            {eyebrow && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_TECH }}
                className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3"
              >
                <span className="h-[2px] w-7 shrink-0 bg-gradient-to-r from-[#0066D6] via-[#14C8B8] to-[#7C3AED] sm:w-8" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#14C8B8] sm:text-xs sm:tracking-[0.2em]">
                  {eyebrow}
                </span>
              </motion.div>
            )}

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.05, ease: EASE_TECH }}
              className="text-[1.85rem] leading-[1.14] font-semibold tracking-tight text-white min-[375px]:text-[2.15rem] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] rtl:leading-[1.24]"
            >
              {title}
            </motion.h1>

            {description && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.12, ease: EASE_TECH }}
                className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-lg"
              >
                {description}
              </motion.p>
            )}
          </div>

          {meta && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.16, ease: EASE_TECH }}
              className="min-w-0 border-s-2 border-[#1AA3FF] bg-white/[0.05] px-4 py-3.5 backdrop-blur-sm sm:px-5 sm:py-4 lg:col-span-4"
            >
              {meta}
            </motion.div>
          )}
        </div>
      </div>

      <div className="sinets-beam absolute inset-x-0 bottom-0 opacity-75" />
    </section>
  );
}

export default PageHero;
