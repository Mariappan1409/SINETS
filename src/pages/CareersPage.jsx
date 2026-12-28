import { MapPin, Mail } from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import PlaceholderNotice from "../components/PlaceholderNotice";
import ConsultationBanner from "../components/ConsultationBanner";
import {
  DirectionalArrow,
  ImageMaskReveal,
  PageTransition,
  Reveal,
  SectionHeader,
} from "../components/MotionPrimitives";
import { COMPANY } from "../data/company";
import { CAREER_OPENINGS } from "../data/placeholders";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function CareersPage() {
  const { t, pick } = useLanguage();
  const cultureItems = t("careersPage.cultureItems") || [];

  return (
    <PageTransition>
      <SeoHead
        title={t("careersPage.seoTitle")}
        description={t("careersPage.seoDesc")}
        path="/careers"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.careers"), to: "/careers" },
        ]}
      />

      <PageHero
        eyebrow={t("careersPage.eyebrow")}
        title={t("careersPage.title")}
        description={t("careersPage.description")}
        image={MEDIA.cloudEnterprise}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.careers"), to: "/careers" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("brand.hqLabel")}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {pick(COMPANY.headquarters.city)}, {pick(COMPANY.headquarters.country)}
            </p>
          </div>
        }
      />

      {/* 01 — Engineering Culture Editorial Split */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeader
                index={t("careersPage.cultureIndex")}
                eyebrow={t("careersPage.cultureEyebrow")}
                title={t("careersPage.cultureTitle")}
              />

              <div className="mt-10 divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
                {Array.isArray(cultureItems) &&
                  cultureItems.map((item, idx) => (
                    <Reveal key={idx} delay={idx * 0.06} className="py-5">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#0066D6]">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-[#0B192E]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageMaskReveal className="aspect-[16/11] w-full bg-[#060D1A]">
                <img
                  src={MEDIA.cloudEnterprise}
                  alt="SINETS engineering team workspace"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </ImageMaskReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Structured Role Templates Ledger */}
      <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            index={t("careersPage.rolesIndex")}
            eyebrow={t("careersPage.rolesEyebrow")}
            title={t("careersPage.rolesTitle")}
          />

          <div className="mt-8">
            <PlaceholderNotice compact />
          </div>

          <div className="mt-10 divide-y divide-[#DCE4EE] border-y border-[#DCE4EE] bg-white">
            {CAREER_OPENINGS.map((role) => (
              <Reveal
                key={role.id}
                y={14}
                className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="font-semibold text-[#0066D6]">
                      {pick(role.department)}
                    </span>
                    <span className="text-slate-300">/</span>
                    <span className="text-[#0D9488]">{pick(role.employmentType)}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0B192E]">
                    {pick(role.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {pick(role.summary)}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                    <MapPin className="h-3.5 w-3.5 text-[#0066D6]" />
                    {pick(role.location)}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <a
                    href={`mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
                      `Career Application — ${role.title.en}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-[3px] bg-[#0B192E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0066D6]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#14C8B8]" />
                    {t("careersPage.applyBtn")}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Open Engineering Application Band */}
          <Reveal className="mt-12 grid items-center gap-6 bg-[#0B192E] p-8 text-white sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h3 className="text-xl font-semibold sm:text-2xl">
                {t("careersPage.openApplicationTitle")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t("careersPage.openApplicationDesc")}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a
                href={`mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
                  "Engineering Career Profile — SINETS Solutions"
                )}`}
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#0066D6] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#1AA3FF] hover:text-[#060D1A]"
              >
                {t("careersPage.openApplicationBtn")}
                <DirectionalArrow variant="up-right" className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <ConsultationBanner />
    </PageTransition>
  );
}

export default CareersPage;
