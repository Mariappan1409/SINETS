import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { EASE_TECH } from "../utils/motion";
import { useLanguage } from "../context/LanguageContext";

export function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.32, ease: EASE_TECH }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  once = true,
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-36px" }}
      transition={{ duration: 0.56, delay, ease: EASE_TECH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageMaskReveal({
  children,
  className = "",
  delay = 0,
  once = true,
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { clipPath: "inset(6% 0% 0% 0%)", opacity: 0, scale: 1.02 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
      viewport={{ once, margin: "-36px" }}
      transition={{ duration: 0.72, delay, ease: EASE_TECH }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

export const ClipReveal = ImageMaskReveal;

export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  index,
  className = "",
}) {
  return (
    <Reveal className={`flex flex-col items-start text-start ${className}`}>
      <div className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
        {index && (
          <span
            className={`font-mono text-xs font-semibold tracking-wider ${
              dark ? "text-[#14C8B8]" : "text-[#0066D6]"
            }`}
          >
            {index}
          </span>
        )}
        <span
          className="h-[2px] w-7 bg-gradient-to-r from-[#0066D6] via-[#14C8B8] to-[#7C3AED] sm:w-9"
          aria-hidden="true"
        />
        <span
          className={`tracking-eyebrow font-mono text-[11px] font-medium uppercase tracking-[0.18em] sm:text-xs ${
            dark ? "text-slate-300" : "text-[#475569]"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`max-w-3xl text-[1.65rem] leading-[1.18] font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] rtl:leading-[1.26] ${
          dark ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3.5 max-w-2xl text-[15px] leading-relaxed sm:mt-4 sm:text-lg ${
            dark ? "text-slate-300" : "text-[#475569]"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function MetricCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReduced) return;

    let rafId;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} dir="ltr" className="inline-block tabular-nums">
      {prefersReduced ? value : displayValue}
      {suffix}
    </span>
  );
}

export function DirectionalArrow({ variant = "right", className = "h-4 w-4" }) {
  const { isRTL } = useLanguage();
  if (variant === "up-right") {
    return (
      <ArrowUpRight
        className={`${className} ${isRTL ? "-scale-x-100" : ""}`}
        aria-hidden="true"
      />
    );
  }
  return (
    <ArrowRight
      className={`${className} ${isRTL ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    />
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 480);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={lang === "ar" ? "العودة للأعلى" : "Back to top"}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.22, ease: EASE_TECH }}
          className="touch-press fixed end-4 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B192E]/95 text-white shadow-[0_12px_28px_-8px_rgba(6,13,26,0.55)] backdrop-blur-sm transition-colors hover:border-[#14C8B8] hover:bg-[#0066D6] sm:end-6 sm:bottom-6"
        >
          <ArrowUp className="h-4 w-4 text-[#14C8B8]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
