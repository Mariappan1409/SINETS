import { useRef } from "react";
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

  const leadProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  const scrollRail = (direction) => {
    if (!railRef.current) return;
    const distance = Math.min(railRef.current.clientWidth * 0.72, 560);
    const delta = direction === "next" ? distance : -distance;
    railRef.current.scrollBy({
      left: isRTL ? -delta : delta,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index={t("home.projects.index")}
            eyebrow={t("home.projects.eyebrow")}
            title={t("home.projects.title")}
            description={t("home.projects.description")}
          />

          <Reveal delay={0.1} className="shrink-0">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2.5 border-b-2 border-[#0B192E] pb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
            >
              {t("home.projects.viewAll")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Lead Asymmetric Editorial Project Spread (Large Image-Led) */}
        <div className="mt-14 grid items-center gap-8 border-t border-[#DCE4EE] pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Link
              to={`/projects/${leadProject.slug}`}
              className="group block overflow-hidden bg-[#060D1A]"
            >
              <ImageMaskReveal className="aspect-[16/10] w-full">
                <img
                  src={leadProject.image}
                  alt={pick(leadProject.title)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </ImageMaskReveal>
            </Link>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
              <span className="text-[#0066D6] font-semibold">{leadProject.id}</span>
              <span className="text-slate-300">/</span>
              <span className="text-[#0D9488]">{pick(leadProject.category)}</span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B192E] sm:text-3xl lg:text-[2.1rem] lg:leading-[1.16]">
              <Link
                to={`/projects/${leadProject.slug}`}
                className="transition-colors hover:text-[#0066D6]"
              >
                {pick(leadProject.title)}
              </Link>
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {pick(leadProject.overview)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[#EAF0F7] py-4 text-xs text-[#475569]">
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
              className="group mt-7 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0066D6] transition-colors hover:text-[#0B192E]"
            >
              {t("home.projects.inspectCase")}
              <DirectionalArrow
                variant="right"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        {/* Horizontal Editorial Project Rail with Varied Proportions */}
        <div className="mt-16 border-t border-[#DCE4EE] pt-10">
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              {t("home.projects.scrollHint")}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                aria-label="Previous projects"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#DCE4EE] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
              >
                <ChevronLeft className="rtl-flip h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                aria-label="Next projects"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#DCE4EE] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
              >
                <ChevronRight className="rtl-flip h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:gap-8"
          >
            {secondaryProjects.map((project, idx) => {
              // Vary image frame proportions for genuine art-directed editorial rhythm
              const isWide = idx % 2 === 0;
              return (
                <article
                  key={project.slug}
                  className={`group shrink-0 snap-start ${
                    isWide
                      ? "w-[84vw] sm:w-[500px] lg:w-[540px]"
                      : "w-[78vw] sm:w-[400px] lg:w-[420px]"
                  }`}
                >
                  <Link to={`/projects/${project.slug}`} className="block">
                    <div
                      className={`relative overflow-hidden bg-[#060D1A] ${
                        isWide ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={pick(project.title)}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                      <div className="absolute start-4 bottom-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#14C8B8]" />
                        {pick(project.location)}
                      </div>
                    </div>

                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D9488]">
                          {project.id} &middot; {pick(project.category)}
                        </p>
                        <h3 className="mt-1.5 text-lg font-semibold text-[#0B192E] transition-colors group-hover:text-[#0066D6] sm:text-xl">
                          {pick(project.title)}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                          {pick(project.shortDescription)}
                        </p>
                      </div>
                      <DirectionalArrow
                        variant="up-right"
                        className="mt-2 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0066D6]"
                      />
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjectsSection;
