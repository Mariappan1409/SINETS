import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import ConsultationBanner from "../components/ConsultationBanner";
import {
  DirectionalArrow,
  ImageMaskReveal,
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { INDUSTRIES } from "../data/industries";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function IndustriesPage() {
  const { t, pick } = useLanguage();

  return (
    <PageTransition>
      <SeoHead
        title={t("industriesPage.seoTitle")}
        description={t("industriesPage.seoDesc")}
        path="/industries"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.industries"), to: "/industries" },
        ]}
      />

      <PageHero
        eyebrow={t("industriesPage.eyebrow")}
        title={t("industriesPage.title")}
        description={t("industriesPage.description")}
        image={MEDIA.cybersecurityOps}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.industries"), to: "/industries" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("industriesPage.crossSectorEyebrow")}
            </p>
            <p className="mt-1.5 text-sm font-medium text-white">
              {t("industriesPage.crossSectorTitle")}
            </p>
          </div>
        }
      />

      {/* Alternating Split-Screen Editorial Sector Chapters */}
      <section className="bg-white py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] divide-y divide-[#DCE4EE] px-4 sm:px-6 lg:px-10">
          {INDUSTRIES.map((ind, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={ind.slug}
                id={ind.slug}
                className="grid items-center gap-7 py-10 first:pt-2 sm:gap-10 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : ""}`}>
                  <ImageMaskReveal className="aspect-[16/10] w-full bg-[#060D1A]">
                    <img
                      src={ind.image}
                      alt={pick(ind.name)}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                  </ImageMaskReveal>
                </div>

                <Reveal
                  delay={0.08}
                  className={`lg:col-span-6 ${isEven ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0066D6]">
                      {ind.id} / 10
                    </span>
                    <span className="h-px w-8 bg-[#CBD5E1]" />
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B192E] sm:text-3xl lg:text-4xl">
                    {pick(ind.name)}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#475569]">
                    {pick(ind.summary)}
                  </p>

                  <div className="mt-7 border-t border-[#EAF0F7] pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0D9488]">
                      {t("industriesPage.keyCapabilities")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ind.keyNeeds.map((need) => (
                        <span
                          key={need.en}
                          className="border border-[#DCE4EE] bg-[#F4F7FB] px-3.5 py-1.5 text-xs font-medium text-[#0B192E]"
                        >
                          {pick(need)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/contact?industry=${encodeURIComponent(ind.name.en)}`}
                    className="group mt-8 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0066D6] hover:text-[#0B192E]"
                  >
                    {t("industriesPage.discussSector")}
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

export default IndustriesPage;
