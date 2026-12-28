import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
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
import { SERVICE_CATEGORIES, SERVICES } from "../data/services";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

const DISCIPLINES = SERVICE_CATEGORIES.filter((c) => c.key !== "All");

function ServicesPage() {
  const { t, pick } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchesCat =
        selectedCategory === "All" || svc.categoryKey === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        svc.title.en.toLowerCase().includes(q) ||
        svc.title.ar.toLowerCase().includes(q) ||
        svc.shortDescription.en.toLowerCase().includes(q) ||
        svc.shortDescription.ar.toLowerCase().includes(q) ||
        svc.category.en.toLowerCase().includes(q) ||
        svc.category.ar.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const groupedDisciplines = useMemo(() => {
    return DISCIPLINES.map((disc) => ({
      ...disc,
      services: filteredServices.filter((s) => s.categoryKey === disc.key),
    })).filter((g) => g.services.length > 0);
  }, [filteredServices]);

  const serviceCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "SINETS Enterprise Technology Capabilities",
    itemListElement: SERVICES.map((svc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: pick(svc.title),
      url: `https://www.sinetsolutions.com/services/${svc.slug}`,
    })),
  };

  return (
    <PageTransition>
      <SeoHead
        title={t("servicesPage.seoTitle")}
        description={t("servicesPage.seoDesc")}
        path="/services"
        structuredData={serviceCatalogSchema}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.services"), to: "/services" },
        ]}
      />

      <PageHero
        eyebrow={t("servicesPage.eyebrow")}
        title={t("servicesPage.title")}
        description={t("servicesPage.description")}
        image={MEDIA.networkSwitches}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.services"), to: "/services" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("hero.disciplinesLabel")}
            </p>
            <p className="mt-1 text-lg font-semibold text-white">
              {t("hero.disciplinesValue")}
            </p>
          </div>
        }
      />

      {/* Responsive Filter & Search Control Bar — Non-blocking on Mobile, Sticky on Desktop */}
      <section className="border-b border-[#DCE4EE] bg-white/96 backdrop-blur-md lg:sticky lg:top-[72px] lg:z-30">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3.5 sm:px-6 sm:py-4 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`touch-press min-h-[40px] shrink-0 rounded-[3px] px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 ${
                    active
                      ? "bg-[#0B192E] text-white"
                      : "bg-[#F4F7FB] text-[#475569] hover:bg-[#EAF0F7] hover:text-[#0B192E]"
                  }`}
                >
                  {pick(cat)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("servicesPage.searchPlaceholder")}
              className="w-full rounded-[3px] border border-[#DCE4EE] bg-[#F4F7FB] py-2.5 ps-10 pe-9 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[#0066D6] focus:bg-white focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 end-3 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Editorial Discipline Chapters */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.16em] text-[#64748B] sm:mb-12">
            {t("servicesPage.showing")} {filteredServices.length} {t("servicesPage.of")}{" "}
            {SERVICES.length} {t("servicesPage.capabilities")}
          </p>

          {groupedDisciplines.length === 0 ? (
            <div className="border border-[#DCE4EE] bg-[#F4F7FB] p-8 text-center sm:p-12">
              <p className="text-sm text-[#475569] sm:text-base">{t("servicesPage.noResults")}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-5 min-h-[44px] rounded-[3px] bg-[#0B192E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0066D6]"
              >
                {t("servicesPage.clearFilters")}
              </button>
            </div>
          ) : (
            <div className="space-y-16 sm:space-y-24 lg:space-y-32">
              {groupedDisciplines.map((group, groupIdx) => {
                const isReversed = groupIdx % 2 === 1;
                return (
                  <div
                    key={group.key}
                    className="grid items-start gap-8 border-t border-[#DCE4EE] pt-10 sm:gap-10 sm:pt-12 lg:grid-cols-12 lg:gap-14"
                  >
                    <div
                      className={`lg:sticky lg:top-40 lg:col-span-5 ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
                        0{groupIdx + 1} / 04
                      </span>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0B192E] sm:text-3xl">
                        {pick(group)}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
                        {pick(group.tagline)}
                      </p>

                      <ImageMaskReveal className="mt-5 aspect-[16/10] w-full bg-[#060D1A] sm:mt-6">
                        <img
                          src={group.image}
                          alt={pick(group)}
                          className="h-full w-full object-cover object-center"
                          loading="lazy"
                          decoding="async"
                        />
                      </ImageMaskReveal>
                    </div>

                    <div className={`lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`}>
                      <div className="divide-y divide-[#DCE4EE] border-b border-[#DCE4EE]">
                        {group.services.map((svc) => (
                          <Reveal key={svc.slug} y={12}>
                            <Link
                              to={`/services/${svc.slug}`}
                              className="touch-press group flex items-start justify-between gap-4 py-5 transition-colors hover:bg-[#F4F7FB]/70 sm:gap-5 sm:px-4 sm:py-6"
                            >
                              <div className="flex min-w-0 items-start gap-3.5 sm:gap-5">
                                <span className="mt-1 font-mono text-xs font-semibold text-[#0D9488] tabular-nums">
                                  {svc.id}
                                </span>
                                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] bg-[#F4F7FB] text-[#0066D6] transition-colors group-hover:bg-[#0066D6] group-hover:text-white">
                                  <ServiceIcon name={svc.iconName} className="h-4 w-4" />
                                </span>
                                <div className="min-w-0">
                                  <h3 className="text-base font-semibold text-[#0B192E] transition-colors group-hover:text-[#0066D6] sm:text-lg">
                                    {pick(svc.title)}
                                  </h3>
                                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                                    {pick(svc.shortDescription)}
                                  </p>
                                  <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0066D6]">
                                    {t("servicesPage.viewDetails")}
                                    <DirectionalArrow variant="right" className="h-3.5 w-3.5" />
                                  </span>
                                </div>
                              </div>

                              <DirectionalArrow
                                variant="up-right"
                                className="mt-2 h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-[#0066D6] sm:h-5 sm:w-5"
                              />
                            </Link>
                          </Reveal>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ConsultationBanner />
    </PageTransition>
  );
}

export default ServicesPage;
