import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import ConsultationBanner from "../components/ConsultationBanner";
import {
  DirectionalArrow,
  ImageMaskReveal,
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { getProjectBySlug, PROJECTS } from "../data/projects";
import { useLanguage } from "../context/LanguageContext";

function ProjectDetailPage() {
  const { slug } = useParams();
  const { t, pick } = useLanguage();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <PageTransition>
        <SeoHead title={t("projectDetail.notFoundTitle")} path={`/projects/${slug}`} />
        <section className="flex min-h-[70vh] items-center justify-center bg-white px-6 pt-32 pb-20 text-center">
          <div className="max-w-lg">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0066D6]">404</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#0B192E]">
              {t("projectDetail.notFoundTitle")}
            </h1>
            <p className="mt-3 text-sm text-[#475569]">{t("projectDetail.notFoundDesc")}</p>
            <Link
              to="/projects"
              className="mt-8 inline-flex items-center gap-2 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0066D6]"
            >
              {t("projectDetail.backToProjects")}
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <PageTransition>
      <SeoHead
        title={`${pick(project.title)} | SINETS SOLUTIONS`}
        description={pick(project.overview)}
        path={`/projects/${project.slug}`}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.projects"), to: "/projects" },
          { label: pick(project.title), to: `/projects/${project.slug}` },
        ]}
      />

      <PageHero
        eyebrow={`${project.id} / ${pick(project.category)}`}
        title={pick(project.title)}
        description={pick(project.shortDescription)}
        image={project.image}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.projects"), to: "/projects" },
          { label: pick(project.title), to: `/projects/${project.slug}` },
        ]}
        meta={
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#14C8B8]">
              {t("projectDetail.metaLocation")}
            </p>
            <p className="mt-1 text-base font-semibold text-white">
              {pick(project.location)}
            </p>
            <p className="mt-0.5 text-xs text-slate-300">{pick(project.region)}</p>
          </div>
        }
      />

      {/* Editorial Metadata Ledger */}
      <section className="border-b border-[#DCE4EE] bg-[#F4F7FB]">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#64748B]">
              {t("projectDetail.metaIndustry")}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0B192E]">
              {pick(project.industry)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#64748B]">
              {t("projectDetail.metaCategory")}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0B192E]">
              {pick(project.category)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#64748B]">
              {t("projectDetail.metaRegion")}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0B192E]">
              {pick(project.region)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#64748B]">
              {t("projectDetail.metaClient")}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              {pick(project.clientStatus)}
            </p>
          </div>
        </div>
      </section>

      {/* Project-Focused Editorial Case Body */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-14 lg:col-span-8">
              <Reveal>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
                  {t("projectDetail.overviewEyebrow")}
                </p>
                <p className="mt-4 text-xl font-light leading-relaxed text-[#0B192E] sm:text-2xl">
                  {pick(project.overview)}
                </p>
              </Reveal>

              {/* Visual Architecture Gallery */}
              <div className="grid gap-6 sm:grid-cols-2">
                {project.gallery.map((imgSrc, idx) => (
                  <ImageMaskReveal
                    key={idx}
                    delay={idx * 0.08}
                    className={`bg-[#060D1A] ${
                      idx === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${pick(project.title)} — ${idx + 1}`}
                      className="h-full w-full object-cover object-center"
                    />
                  </ImageMaskReveal>
                ))}
              </div>

              {/* Scope of Delivery */}
              <Reveal className="border-t border-[#DCE4EE] pt-10">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
                  {t("projectDetail.scopeEyebrow")}
                </p>
                <ul className="mt-6 divide-y divide-[#EAF0F7] border-y border-[#EAF0F7]">
                  {(pick(project.scopeOfWork) || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 py-4">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#F4F7FB] text-[#0D9488]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed font-medium text-[#0F172A] sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Right Sidebar: Deployed Services + Similar Project CTA */}
            <aside className="space-y-8 lg:col-span-4">
              <div className="border-t-2 border-[#0066D6] bg-[#F4F7FB] p-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B192E]">
                  {t("projectDetail.servicesEyebrow")}
                </p>
                <ul className="mt-5 divide-y divide-[#DCE4EE]">
                  {project.servicesDelivered.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        to={`/services/${svc.slug}`}
                        className="group flex items-center justify-between py-3.5 text-sm font-semibold text-[#0B192E] transition-colors hover:text-[#0066D6]"
                      >
                        <span>{pick(svc.label)}</span>
                        <DirectionalArrow
                          variant="up-right"
                          className="h-4 w-4 text-slate-400 group-hover:text-[#0066D6]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0B192E] p-8 text-white">
                <div className="sinets-beam mb-6" />
                <h2 className="text-xl font-semibold text-white">
                  {t("projectDetail.similarInquiry")}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {t("projectDetail.similarDesc")}
                </p>
                <Link
                  to={`/contact?project=${encodeURIComponent(project.title.en)}`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#0066D6] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#1AA3FF] hover:text-[#060D1A]"
                >
                  {t("nav.ctaFull")}
                  <DirectionalArrow variant="up-right" className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Continue Exploring */}
      <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
            {t("projectDetail.moreProjectsEyebrow")}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#0B192E] sm:text-3xl">
            {t("projectDetail.moreProjectsTitle")}
          </h2>

          <div className="mt-10 divide-y divide-[#DCE4EE] border-y border-[#DCE4EE] bg-white">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#F4F7FB] sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D9488]">
                    {item.id} &middot; {pick(item.location)}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#0B192E] group-hover:text-[#0066D6]">
                    {pick(item.title)}
                  </h3>
                </div>
                <DirectionalArrow
                  variant="up-right"
                  className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-[#0066D6]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </PageTransition>
  );
}

export default ProjectDetailPage;
