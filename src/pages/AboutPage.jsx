import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import ConsultationBanner from "../components/ConsultationBanner";
import PlaceholderNotice from "../components/PlaceholderNotice";
import {
  DirectionalArrow,
  ImageMaskReveal,
  MetricCounter,
  PageTransition,
  Reveal,
  SectionHeader,
} from "../components/MotionPrimitives";
import { COMPANY } from "../data/company";
import { CERTIFICATION_SLOTS } from "../data/placeholders";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function AboutPage() {
  const { t, pick } = useLanguage();

  return (
    <PageTransition>
      <SeoHead
        title={t("about.seoTitle")}
        description={t("about.seoDesc")}
        path="/about"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.about"), to: "/about" },
        ]}
      />

      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.description")}
        image={MEDIA.datacenterCore}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.about"), to: "/about" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("brand.hqLabel")}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {pick(COMPANY.headquarters.city)}, {pick(COMPANY.headquarters.region)}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400" dir="ltr">
              {COMPANY.headquarters.coordinates}
            </p>
          </div>
        }
      />

      {/* 01 — Editorial Narrative & Visual Spread */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeader
                index={t("about.storyIndex")}
                eyebrow={t("about.storyEyebrow")}
                title={t("about.storyTitle")}
              />

              <Reveal delay={0.1} className="mt-7 space-y-5 text-base leading-relaxed text-[#475569]">
                {COMPANY.introduction.paragraphs.map((p, idx) => (
                  <p key={idx}>{pick(p)}</p>
                ))}
              </Reveal>

              <Reveal delay={0.18} className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#0066D6]"
                >
                  {t("about.exploreServices")}
                  <DirectionalArrow variant="up-right" className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#DCE4EE] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
                >
                  {t("about.contactCta")}
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageMaskReveal className="aspect-[16/11] w-full bg-[#060D1A]">
                <img
                  src={MEDIA.cloudEnterprise}
                  alt="SINETS engineering team collaborating on enterprise infrastructure architecture"
                  className="h-full w-full object-cover object-center"
                />
              </ImageMaskReveal>
            </div>
          </div>

          {/* Open Typographic Verified Metrics Band */}
          <Reveal delay={0.12} className="mt-20 border-y border-[#DCE4EE] py-10">
            <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-[#DCE4EE] rtl:lg:divide-x-reverse">
              {COMPANY.verifiedStats.map((stat, idx) => (
                <div key={stat.label.en} className={idx > 0 ? "lg:ps-10" : ""}>
                  <p className="text-4xl font-light tracking-tight text-[#0B192E] sm:text-5xl">
                    <MetricCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#475569]">
                    {pick(stat.label)}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 — Midnight Mission & Vision Diptych */}
      <section className="tech-grid-dark bg-[#060D1A] py-14 text-white sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            index={t("about.purposeIndex")}
            eyebrow={t("about.purposeEyebrow")}
            title={t("about.purposeTitle")}
            dark
          />

          <div className="mt-14 grid gap-10 border-t border-white/12 pt-12 md:grid-cols-2 md:gap-16">
            <Reveal className="border-s-2 border-[#14C8B8] ps-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#14C8B8]">
                {pick(COMPANY.mission.title)}
              </p>
              <p className="mt-4 text-2xl font-light leading-snug text-white sm:text-3xl">
                {pick(COMPANY.mission.statement)}
              </p>
            </Reveal>

            <Reveal delay={0.12} className="border-s-2 border-[#1AA3FF] ps-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1AA3FF]">
                {pick(COMPANY.vision.title)}
              </p>
              <p className="mt-4 text-2xl font-light leading-snug text-white sm:text-3xl">
                {pick(COMPANY.vision.statement)}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — Eight Engineering Commitments (Minimal Typographic List) */}
      <section className="bg-[#F4F7FB] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            index={t("about.strengthsIndex")}
            eyebrow={t("about.strengthsEyebrow")}
            title={t("about.strengthsTitle")}
          />

          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.strengths.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={Math.min(idx * 0.04, 0.25)}
                className="border-t border-[#CBD5E1] pt-5"
              >
                <span className="font-mono text-xs font-semibold text-[#0066D6]">
                  {item.index}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#0B192E]">
                  {pick(item.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {pick(item.description)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Accreditations & Governance Framework */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            index={t("about.accreditationIndex")}
            eyebrow={t("about.accreditationEyebrow")}
            title={t("about.accreditationTitle")}
            description={t("about.accreditationDesc")}
          />

          <div className="mt-8">
            <PlaceholderNotice compact />
          </div>

          <div className="mt-10 divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
            {CERTIFICATION_SLOTS.map((cert) => (
              <div
                key={cert.id}
                className="grid items-center gap-4 py-6 md:grid-cols-12"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0066D6] md:col-span-3">
                  {pick(cert.code)}
                </span>
                <h3 className="text-base font-semibold text-[#0B192E] md:col-span-4">
                  {pick(cert.title)}
                </h3>
                <p className="text-sm text-[#64748B] md:col-span-5">
                  {pick(cert.status)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Dammam Headquarters Presence */}
      <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                index={t("about.hqIndex")}
                eyebrow={t("about.hqEyebrow")}
                title={t("about.hqTitle")}
              />
              <ul className="mt-8 space-y-4 text-sm text-[#475569]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0066D6]" />
                  <span>{pick(COMPANY.headquarters.fullAddress)}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#0066D6]" />
                  <a href={COMPANY.contact.phoneHref} className="font-medium text-[#0B192E] hover:text-[#0066D6]" dir="ltr">
                    {COMPANY.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#0066D6]" />
                  <a href={COMPANY.contact.emailHref} className="font-medium text-[#0B192E] hover:text-[#0066D6]" dir="ltr">
                    {COMPANY.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#DCE4EE] bg-white">
                <iframe
                  title="SINETS Dammam Headquarters Map"
                  src={COMPANY.headquarters.mapEmbedUrl}
                  className="h-72 w-full border-0 sm:h-80"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </PageTransition>
  );
}

export default AboutPage;
