import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionHeader } from "../MotionPrimitives";
import { useLanguage } from "../../context/LanguageContext";
import { EASE_TECH } from "../../utils/motion";

/**
 * Visual storytelling section presenting SINETS's 4-layer enterprise
 * integration architecture with a custom interactive SVG optical diagram.
 * Uses strictly verified SINETS disciplines without inventing capabilities.
 */
function TechArchitectureSection() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const layers = t("home.architecture.layers") || [];
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <section className="tech-grid-dark relative overflow-hidden bg-[#060D1A] py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 start-1/3 h-[420px] w-[420px] rounded-full bg-[#0066D6]/14 blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Header & Custom Interactive Architecture Diagram */}
          <div className="lg:col-span-6">
            <SectionHeader
              index={t("home.architecture.index")}
              eyebrow={t("home.architecture.eyebrow")}
              title={t("home.architecture.title")}
              description={t("home.architecture.description")}
              dark
            />

            {/* Custom Vector Isometric Stack Diagram */}
            <Reveal delay={0.15} className="mt-12">
              <div className="relative border border-white/10 bg-[#0B192E]/70 p-6 sm:p-8">
                <svg
                  viewBox="0 0 520 300"
                  fill="none"
                  className="h-auto w-full"
                  role="img"
                  aria-label="SINETS 4-Layer Enterprise Technology Architecture"
                >
                  {/* Vertical optical data spine */}
                  <line
                    x1="260"
                    y1="26"
                    x2="260"
                    y2="274"
                    stroke="url(#sinetsSpine)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {[0, 1, 2, 3].map((idx) => {
                    const y = 38 + idx * 62;
                    const isSelected = activeLayer === idx;
                    return (
                      <g
                        key={idx}
                        onClick={() => setActiveLayer(idx)}
                        onMouseEnter={() => setActiveLayer(idx)}
                        className="cursor-pointer"
                      >
                        <motion.path
                          d={`M 80 ${y + 24} L 260 ${y} L 440 ${y + 24} L 260 ${y + 48} Z`}
                          fill={
                            isSelected
                              ? "rgba(0, 102, 214, 0.28)"
                              : "rgba(16, 35, 64, 0.72)"
                          }
                          stroke={isSelected ? "#14C8B8" : "rgba(148, 163, 184, 0.28)"}
                          strokeWidth={isSelected ? "1.8" : "1"}
                          animate={
                            prefersReduced
                              ? undefined
                              : { y: isSelected ? -4 : 0 }
                          }
                          transition={{ duration: 0.3, ease: EASE_TECH }}
                        />
                        <circle
                          cx="260"
                          cy={y + 24}
                          r={isSelected ? 5 : 3}
                          fill={isSelected ? "#14C8B8" : "#1AA3FF"}
                        />
                        <text
                          x="50"
                          y={y + 28}
                          fill={isSelected ? "#14C8B8" : "#94A3B8"}
                          fontSize="12"
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight="600"
                        >
                          L{idx + 1}
                        </text>
                        <line
                          x1="440"
                          y1={y + 24}
                          x2="478"
                          y2={y + 24}
                          stroke={isSelected ? "#14C8B8" : "rgba(148,163,184,0.22)"}
                          strokeWidth="1"
                        />
                        <circle
                          cx="482"
                          cy={y + 24}
                          r="2.5"
                          fill={isSelected ? "#14C8B8" : "#475569"}
                        />
                      </g>
                    );
                  })}

                  <defs>
                    <linearGradient
                      id="sinetsSpine"
                      x1="260"
                      y1="26"
                      x2="260"
                      y2="274"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#1AA3FF" />
                      <stop offset="1" stopColor="#14C8B8" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Numbered Layer Breakdown */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {Array.isArray(layers) &&
                layers.map((layer, idx) => {
                  const isSelected = activeLayer === idx;
                  return (
                    <button
                      key={layer.code}
                      type="button"
                      onClick={() => setActiveLayer(idx)}
                      onMouseEnter={() => setActiveLayer(idx)}
                      className={`group flex w-full items-start gap-6 py-7 text-start transition-all ${
                        isSelected ? "bg-white/[0.04] px-5" : "px-2 hover:bg-white/[0.02]"
                      }`}
                    >
                      <span
                        className={`mt-1 inline-flex h-8 w-10 shrink-0 items-center justify-center font-mono text-xs font-semibold transition-colors ${
                          isSelected
                            ? "bg-gradient-to-r from-[#0066D6] to-[#14C8B8] text-white"
                            : "border border-white/15 text-slate-400"
                        }`}
                      >
                        {layer.code}
                      </span>

                      <div>
                        <h3
                          className={`text-lg font-semibold transition-colors sm:text-xl ${
                            isSelected ? "text-white" : "text-slate-300 group-hover:text-white"
                          }`}
                        >
                          {layer.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {layer.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechArchitectureSection;
