import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionHeader } from "../MotionPrimitives";
import { useLanguage } from "../../context/LanguageContext";
import { EASE_TECH } from "../../utils/motion";

const LAYER_COLORS = [
  { stroke: "#1AA3FF", fill: "rgba(0, 102, 214, 0.30)", badge: "from-[#0066D6] to-[#1AA3FF]" },
  { stroke: "#22D3EE", fill: "rgba(34, 211, 238, 0.22)", badge: "from-[#0A7AE8] to-[#22D3EE]" },
  { stroke: "#14C8B8", fill: "rgba(20, 200, 184, 0.24)", badge: "from-[#0D9488] to-[#14C8B8]" },
  { stroke: "#A78BFA", fill: "rgba(124, 58, 237, 0.26)", badge: "from-[#0066D6] to-[#7C3AED]" },
];

function TechArchitectureSection() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const layers = t("home.architecture.layers") || [];
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <section className="tech-grid-dark relative overflow-hidden bg-[#060D1A] py-16 text-white sm:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="tech-orb-blue pointer-events-none absolute -top-24 start-1/4 h-[360px] w-[360px] rounded-full opacity-70"
      />
      <div
        aria-hidden="true"
        className="tech-orb-teal-violet pointer-events-none absolute -bottom-24 end-1/6 h-[320px] w-[320px] rounded-full opacity-60"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Header & Custom Interactive Colorful Isometric Stack Diagram */}
          <div className="lg:col-span-6">
            <SectionHeader
              index={t("home.architecture.index")}
              eyebrow={t("home.architecture.eyebrow")}
              title={t("home.architecture.title")}
              description={t("home.architecture.description")}
              dark
            />

            <Reveal delay={0.12} className="mt-8 sm:mt-12">
              <div className="relative border border-white/10 bg-[#0B192E]/75 p-4 sm:p-8">
                <div className="sinets-beam mb-4 opacity-70" />
                <svg
                  viewBox="0 0 480 280"
                  fill="none"
                  className="h-auto w-full"
                  role="img"
                  aria-label="SINETS 4-Layer Enterprise Technology Architecture"
                >
                  <line
                    x1="240"
                    y1="22"
                    x2="240"
                    y2="258"
                    stroke="url(#sinetsSpineGrad)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {[0, 1, 2, 3].map((idx) => {
                    const y = 30 + idx * 58;
                    const isSelected = activeLayer === idx;
                    const palette = LAYER_COLORS[idx];
                    return (
                      <g
                        key={idx}
                        onClick={() => setActiveLayer(idx)}
                        onMouseEnter={() => setActiveLayer(idx)}
                        className="cursor-pointer"
                      >
                        <motion.path
                          d={`M 76 ${y + 22} L 240 ${y} L 404 ${y + 22} L 240 ${y + 44} Z`}
                          fill={isSelected ? palette.fill : "rgba(16, 35, 64, 0.72)"}
                          stroke={isSelected ? palette.stroke : "rgba(148, 163, 184, 0.28)"}
                          strokeWidth={isSelected ? "1.8" : "1"}
                          animate={prefersReduced ? undefined : { y: isSelected ? -4 : 0 }}
                          transition={{ duration: 0.28, ease: EASE_TECH }}
                        />
                        <circle
                          cx="240"
                          cy={y + 22}
                          r={isSelected ? 5 : 3}
                          fill={palette.stroke}
                        />
                        <text
                          x="36"
                          y={y + 26}
                          fill={isSelected ? palette.stroke : "#94A3B8"}
                          fontSize="12"
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight="600"
                        >
                          L{idx + 1}
                        </text>
                        <line
                          x1="404"
                          y1={y + 22}
                          x2="440"
                          y2={y + 22}
                          stroke={isSelected ? palette.stroke : "rgba(148,163,184,0.22)"}
                          strokeWidth="1"
                        />
                        <circle
                          cx="444"
                          cy={y + 22}
                          r="3"
                          fill={isSelected ? palette.stroke : "#475569"}
                        />
                      </g>
                    );
                  })}

                  <defs>
                    <linearGradient
                      id="sinetsSpineGrad"
                      x1="240"
                      y1="22"
                      x2="240"
                      y2="258"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#1AA3FF" />
                      <stop offset="0.45" stopColor="#22D3EE" />
                      <stop offset="0.75" stopColor="#14C8B8" />
                      <stop offset="1" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </Reveal>
          </div>

          {/* Interactive Numbered Layer Breakdown */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {Array.isArray(layers) &&
                layers.map((layer, idx) => {
                  const isSelected = activeLayer === idx;
                  const palette = LAYER_COLORS[idx % LAYER_COLORS.length];
                  return (
                    <button
                      key={layer.code}
                      type="button"
                      onClick={() => setActiveLayer(idx)}
                      onMouseEnter={() => setActiveLayer(idx)}
                      className={`touch-press group flex w-full items-start gap-4 py-5 text-start transition-all sm:gap-6 sm:py-7 ${
                        isSelected
                          ? "bg-white/[0.05] px-4 sm:px-5"
                          : "px-1 hover:bg-white/[0.02] sm:px-2"
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-[2px] font-mono text-xs font-semibold transition-all ${
                          isSelected
                            ? `bg-gradient-to-r ${palette.badge} text-white`
                            : "border border-white/15 text-slate-400"
                        }`}
                      >
                        {layer.code}
                      </span>

                      <div className="min-w-0">
                        <h3
                          className={`text-base font-semibold transition-colors sm:text-xl ${
                            isSelected ? "text-white" : "text-slate-300 group-hover:text-white"
                          }`}
                        >
                          {layer.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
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
