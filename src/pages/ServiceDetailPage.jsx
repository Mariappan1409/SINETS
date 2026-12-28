import { Link, useParams } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import ConsultationBanner from "../components/ConsultationBanner";
import ServiceIcon from "../components/ServiceIcon";
import {
  DirectionalArrow,
  ImageMaskReveal,
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { getServiceBySlug, SERVICES } from "../data/services";
import { COMPANY } from "../data/company";
import { useLanguage } from "../context/LanguageContext";

function ServiceDetailPage() {
  const { slug } = useParams();
  const { t, pick } = useLanguage();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <PageTransition>
        <SeoHead title={t("serviceDetail.notFoundTitle")} path={`/services/${slug}`} />
        <section className="flex min-h-[70vh] items-center justify-center bg-white px-6 pt-32 pb-20 text-center">
          <div className="max-w-lg">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0066D6]">404</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#0B192E]">
              {t("serviceDetail.notFoundTitle")}
            </h1>
            <p className="mt-3 text-sm text-[#475569]">{t("serviceDetail.notFoundDesc")}</p>
            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-2 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0066D6]"
            >
              {t("serviceDetail.backToServices")}
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const relatedServices = (service.relatedSlugs || [])
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter(Boolean);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pick(service.title),
    serviceType: pick(service.category),
    description: pick(service.overview),
    provider: {
      "@type": "Organization",
      name: COMPANY.legalName,
      url: COMPANY.website,
    },
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
  };

  return (
    <PageTransition>
      <SeoHead
        title={`${pick(service.title)} | SINETS SOLUTIONS`}
        description={pick(service.overview)}
        path={`/services/${service.slug}`}
        structuredData={serviceSchema}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.services"), to: "/services" },
          { label: pick(service.title), to: `/services/${service.slug}` },
        ]}
      />

      <PageHero
        eyebrow={`${service.id} / ${pick(service.category)}`}
        title={pick(service.title)}
        description={pick(service.shortDescription)}
        image={service.image}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.services"), to: "/services" },
          { label: pick(service.title), to: `/services/${service.slug}` },
        ]}
        meta={
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#0066D6]/25 text-[#14C8B8]">
              <ServiceIcon name={service.iconName} className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#14C8B8]">
                {pick(service.category)}
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {t("brand.city")}, {t("brand.country")}
              </p>
            </div>
          </div>
        }
      />

      {/* Editorial Service Storytelling */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Main Technical Narrative */}
            <div className="min-w-0 space-y-10 sm:space-y-14 lg:col-span-8">
              <Reveal>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
                  {t("serviceDetail.overviewEyebrow")}
                </p>
                <p className="mt-4 text-xl font-light leading-relaxed text-[#0B192E] sm:text-2xl">
                  {pick(service.overview)}
                </p>
              </Reveal>

              <ImageMaskReveal className="aspect-[16/9] w-full bg-[#060D1A]">
                <img
                  src={service.image}
                  alt={pick(service.title)}
                  className="h-full w-full object-cover object-center"
                />
              </ImageMaskReveal>

              {/* Deliverables List */}
              <Reveal className="border-t border-[#DCE4EE] pt-10">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
                  {t("serviceDetail.capabilitiesEyebrow")}
                </p>
                <ul className="mt-6 divide-y divide-[#EAF0F7] border-y border-[#EAF0F7]">
                  {(pick(service.capabilities) || []).map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-4 py-4">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#F4F7FB] text-[#0D9488]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed font-medium text-[#0F172A] sm:text-base">
                        {cap}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Applications & Industries Split */}
              <div className="grid gap-10 border-t border-[#DCE4EE] pt-10 sm:grid-cols-2">
                <Reveal>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
                    {t("serviceDetail.applicationsEyebrow")}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-[#475569]">
                    {(pick(service.applications) || []).map((app, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066D6]" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.1}>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
                    {t("serviceDetail.industriesEyebrow")}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.relevantIndustries.map((ind) => (
                      <Link
                        key={ind.en}
                        to="/industries"
                        className="border border-[#DCE4EE] bg-[#F4F7FB] px-3.5 py-2 text-xs font-medium text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
                      >
                        {pick(ind)}
                      </Link>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Sticky Engineering Consultation Column */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="bg-[#0B192E] p-8 text-white">
                  <div className="sinets-beam mb-6" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
                    {t("serviceDetail.directContact")}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    {t("serviceDetail.consultCta")}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {t("serviceDetail.consultDesc")}
                  </p>

                  <div className="mt-7 space-y-3">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title.en)}`}
                      className="btn-tech-primary flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[3px] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
                    >
                      {t("servicesPage.requestQuote")}
                      <DirectionalArrow variant="up-right" className="h-4 w-4" />
                    </Link>

                    <a
                      href={COMPANY.contact.phoneHref}
                      className="touch-press flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[3px] border border-white/20 px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:border-[#14C8B8]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#14C8B8]" />
                      <span dir="ltr">{COMPANY.contact.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#475569] hover:text-[#0066D6]"
                >
                  {t("serviceDetail.backToServices")}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Complementary Capabilities Strip */}
      {relatedServices.length > 0 && (
        <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
              {t("serviceDetail.relatedEyebrow")}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#0B192E] sm:text-3xl">
              {t("serviceDetail.relatedTitle")}
            </h2>

            <div className="mt-10 divide-y divide-[#DCE4EE] border-y border-[#DCE4EE] bg-white">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#F4F7FB] sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-mono text-xs text-[#0D9488]">{rel.id}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0B192E] group-hover:text-[#0066D6]">
                        {pick(rel.title)}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">
                        {pick(rel.shortDescription)}
                      </p>
                    </div>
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
      )}

      <ConsultationBanner />
    </PageTransition>
  );
}

export default ServiceDetailPage;
