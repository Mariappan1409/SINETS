import { motion, useReducedMotion } from "framer-motion";
import Breadcrumbs from "./Breadcrumbs";
import { EASE_TECH } from "../utils/motion";

function PageHero({ eyebrow, title, description, image, breadcrumbs = [], meta }) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#060D1A] pt-32 pb-16 text-white sm:pt-36 lg:pt-40 lg:pb-24">
      {image && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover object-center opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D1A] via-[#060D1A]/88 to-[#0B192E]/70 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-[#060D1A]/40" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Breadcrumbs items={breadcrumbs} dark />

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {eyebrow && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, ease: EASE_TECH }}
                className="mb-4 flex items-center gap-3"
              >
                <span className="h-[2px] w-8 bg-gradient-to-r from-[#0066D6] to-[#14C8B8]" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#14C8B8]">
                  {eyebrow}
                </span>
              </motion.div>
            )}

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.06, ease: EASE_TECH }}
              className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] rtl:leading-[1.22]"
            >
              {title}
            </motion.h1>

            {description && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.14, ease: EASE_TECH }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {description}
              </motion.p>
            )}
          </div>

          {meta && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.2, ease: EASE_TECH }}
              className="border-s-2 border-[#1AA3FF] bg-white/[0.05] px-5 py-4 backdrop-blur-md lg:col-span-4"
            >
              {meta}
            </motion.div>
          )}
        </div>
      </div>

      <div className="sinets-beam absolute inset-x-0 bottom-0 opacity-60" />
    </section>
  );
}

export default PageHero;
