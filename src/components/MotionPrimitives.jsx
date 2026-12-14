import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EASE_TECH } from "../utils/motion";
import { useLanguage } from "../context/LanguageContext";

export function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.34, ease: EASE_TECH }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
  once = true,
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-50px" }}
      transition={{ duration: 0.62, delay, ease: EASE_TECH }}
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
          : { clipPath: "inset(8% 0% 0% 0%)", opacity: 0, scale: 1.03 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
      viewport={{ once, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: EASE_TECH }}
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
      <div className="mb-4 flex items-center gap-3">
        {index && (
          <span
            className={`font-mono text-xs font-medium tracking-wider ${
              dark ? "text-[#14C8B8]" : "text-[#0066D6]"
            }`}
          >
            {index}
          </span>
        )}
        <span
          className="h-[2px] w-8 bg-gradient-to-r from-[#0066D6] to-[#14C8B8]"
          aria-hidden="true"
        />
        <span
          className={`tracking-eyebrow font-mono text-xs font-medium uppercase tracking-[0.2em] ${
            dark ? "text-[#94A3B8]" : "text-[#475569]"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          dark ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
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
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReduced) return;

    let rafId;
    const duration = 1300;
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
