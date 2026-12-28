import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import {
  DirectionalArrow,
  ImageMaskReveal,
  Reveal,
  SectionHeader,
} from "../MotionPrimitives";
import { PROJECTS } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";

function FeaturedProjectsSection() {
  const { t, pick, isRTL } = useLanguage();
  const railRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const leadProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  const scrollRail = (direction) => {
    if (!railRef.current) return;
    const distance = Math.min(railRef.current.clientWidth * 0.82, 540);
    const delta = direction === "next" ? distance : -distance;
    railRef.current.scrollBy({
      left: isRTL ? -delta : delta,
      behavior: "smooth",
    });
  };

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = Math.min(1, Math.max(0, Math.abs(el.scrollLeft) / maxScroll));
    setActiveSlide(Math.round(ratio * (secondaryProjects.length - 1)));
  };

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
          <SectionHeader
            index={t("home.projects.index")}
            eyebrow={t("home.projects.eyebrow")}
            title={t("home.projects.title")}
            description={t("home.projects.description")}
          />

          <Reveal delay={0.1} className="shrink-0">
            <Link
              to="/projects"
              className="group inline-flex min-h-[44px] items-center gap-2.5 border-b-2 border-[#0B192E] pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
            >
              {t("home.projects.viewAll")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Lead Asymmetric Editorial Project Spread */}
        <div className="mt-10 grid items-center gap-7 border-t border-[#DCE4EE] pt-8 sm:mt-14 sm:pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Link
              to={`/projects/${leadProject.slug}`}
              className="group block overflow-hidden bg-[#060D1A]"
            >
              <ImageMaskReveal className="aspect-[16/10] w-full">
                <img
                  src={leadProject.image}
                  alt={pick(leadProject.title)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </ImageMaskReveal>
            </Link>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em]">
              <span className="font-semibold text-[#0066D6]">{leadProject.id}</span>
              <span className="text-slate-300">/</span>
              <span className="text-[#0D9488]">{pick(leadProject.category)}</span>
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0B192E] sm:mt-4 sm:text-3xl lg:text-[2.1rem] lg:leading-[1.16]">
              <Link
                to={`/projects/${leadProject.slug}`}
                className="transition-colors hover:text-[#0066D6]"
              >
                {pick(leadProject.title)}
              </Link>
            </h3>

            <p className="mt-3 text-[15px] leading-relaxed text-[#475569] sm:mt-4 sm:text-base">
              {pick(leadProject.overview)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-[#EAF0F7] py-3.5 text-xs text-[#475569] sm:mt-6 sm:gap-5 sm:py-4">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                <MapPin className="h-3.5 w-3.5 text-[#0066D6]" />
                {pick(leadProject.location)}
              </span>
              <span className="font-mono uppercase tracking-wider text-slate-500">
                {pick(leadProject.industry)}
              </span>
            </div>

            <Link
              to={`/projects/${leadProject.slug}`}
              className="group mt-5 inline-flex min-h-[44px] items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0066D6] transition-colors hover:text-[#0B192E] sm:mt-7"
            >
              {t("home.projects.inspectCase")}
              <DirectionalArrow
                variant="right"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        {/* Mobile-Optimized Horizontal Editorial Project Rail */}
        <div className="mt-12 border-t border-[#DCE4EE] pt-8 sm:mt-16 sm:pt-10">
          <div className="mb-5 flex items-center justify-between gap-4 sm:mb-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B] sm:text-xs">
              {t("home.projects.scrollHint")}
            </span>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                aria-label="Previous projects"
                className="touch-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#DCE4EE] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
              >
                <ChevronLeft className="rtl-flip h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                aria-label="Next projects"
                className="touch-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#DCE4EE] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
              >
                <ChevronRight className="rtl-flip h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            onScroll={handleRailScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-6 lg:gap-8"
          >
            {secondaryProjects.map((project, idx) => {
              const isWide = idx % 2 === 0;
              return (
                <article
                  key={project.slug}
                  className={`group shrink-0 snap-start ${
                    isWide
                      ? "w-[85vw] max-w-[340px] sm:max-w-none sm:w-[480px] lg:w-[540px]"
                      : "w-[82vw] max-w-[320px] sm:max-w-none sm:w-[400px] lg:w-[420px]"
                  }`}
                >
                  <Link to={`/projects/${project.slug}`} className="touch-press block">
                    <div
                      className={`relative overflow-hidden bg-[#060D1A] ${
                        isWide ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={pick(project.title)}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/80 via-transparent to-transparent" />
                      <div className="absolute start-3.5 bottom-3.5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/95 sm:start-4 sm:bottom-4 sm:text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#14C8B8]" />
                        {pick(project.location)}
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-start justify-between gap-3 sm:mt-4 sm:gap-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#0D9488] sm:text-[11px]">
                          {project.id} &middot; {pick(project.category)}
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-[#0B192E] transition-colors group-hover:text-[#0066D6] sm:mt-1.5 sm:text-xl">
                          {pick(project.title)}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:mt-1.5 sm:text-sm">
                          {pick(project.shortDescription)}
                        </p>
                      </div>
                      <DirectionalArrow
                        variant="up-right"
                        className="mt-1.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0066D6]"
                      />
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Subtle Mobile Pagination Progress Dots */}
          <div className="mt-3 flex items-center justify-center gap-2 lg:hidden" aria-hidden="true">
            {secondaryProjects.map((p, idx) => (
              <span
                key={p.slug}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx
                    ? "w-6 bg-gradient-to-r from-[#0066D6] to-[#14C8B8]"
                    : "w-1.5 bg-[#CBD5E1]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjectsSection;
