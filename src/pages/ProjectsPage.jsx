import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import ConsultationBanner from "../components/ConsultationBanner";
import {
  DirectionalArrow,
  ImageMaskReveal,
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/projects";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function ProjectsPage() {
  const { t, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categoryKey === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      <SeoHead
        title={t("projectsPage.seoTitle")}
        description={t("projectsPage.seoDesc")}
        path="/projects"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.projects"), to: "/projects" },
        ]}
      />

      <PageHero
        eyebrow={t("projectsPage.eyebrow")}
        title={t("projectsPage.title")}
        description={t("projectsPage.description")}
        image={MEDIA.datacenterCore}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.projects"), to: "/projects" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("brand.country")}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {t("projectsPage.confidentialNote")}
            </p>
          </div>
        }
      />

      {/* Category Filter Strip */}
      <section className="border-b border-[#DCE4EE] bg-[#F4F7FB]">
        <div className="mx-auto max-w-[1440px] px-4 py-3.5 sm:px-6 sm:py-5 lg:px-10">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`touch-press min-h-[40px] shrink-0 rounded-[3px] px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 ${
                    active
                      ? "bg-[#0B192E] text-white"
                      : "bg-white text-[#475569] hover:text-[#0066D6]"
                  }`}
                >
                  {pick(cat)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Case Study Feed (Varied Proportions, Zero Uniform Card Grids) */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-14 px-4 sm:space-y-20 sm:px-6 lg:space-y-28 lg:px-10">
          {visibleProjects.map((project, idx) => {
            const isAlternated = idx % 2 === 1;
            const isHeroScale = idx === 0;

            return (
              <article
                key={project.slug}
                className="grid items-center gap-8 border-t border-[#DCE4EE] pt-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`${
                    isHeroScale ? "lg:col-span-7" : "lg:col-span-6"
                  } ${isAlternated ? "lg:order-2" : ""}`}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group block overflow-hidden bg-[#060D1A]"
                  >
                    <ImageMaskReveal
                      className={
                        isHeroScale ? "aspect-[16/10] w-full" : "aspect-[4/3] w-full"
                      }
                    >
                      <img
                        src={project.image}
                        alt={pick(project.title)}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    </ImageMaskReveal>
                  </Link>
                </div>

                <Reveal
                  delay={0.08}
                  className={`${
                    isHeroScale ? "lg:col-span-5" : "lg:col-span-6"
                  } ${isAlternated ? "lg:order-1" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="font-semibold text-[#0066D6]">{project.id}</span>
                    <span className="text-slate-300">/</span>
                    <span className="text-[#0D9488]">{pick(project.category)}</span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B192E] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[#0066D6]"
                    >
                      {pick(project.title)}
                    </Link>
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#475569]">
                    {pick(project.overview)}
                  </p>

                  <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-[#EAF0F7] py-4 text-xs">
                    <div>
                      <dt className="font-mono uppercase tracking-wider text-slate-400">
                        {t("projectsPage.location")}
                      </dt>
                      <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#0B192E]">
                        <MapPin className="h-3.5 w-3.5 text-[#0066D6]" />
                        {pick(project.location)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-wider text-slate-400">
                        {t("projectsPage.sector")}
                      </dt>
                      <dd className="mt-1 font-semibold text-[#0B192E]">
                        {pick(project.industry)}
                      </dd>
                    </div>
                  </dl>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="group mt-7 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0066D6] hover:text-[#0B192E]"
                  >
                    {t("projectsPage.viewCase")}
                    <DirectionalArrow
                      variant="right"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <ConsultationBanner />
    </PageTransition>
  );
}

export default ProjectsPage;
