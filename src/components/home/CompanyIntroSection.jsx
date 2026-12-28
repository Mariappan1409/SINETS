import { Link } from "react-router-dom";
import {
  DirectionalArrow,
  ImageMaskReveal,
  MetricCounter,
  Reveal,
  SectionHeader,
} from "../MotionPrimitives";
import { COMPANY } from "../../data/company";
import { MEDIA } from "../../data/media";
import { useLanguage } from "../../context/LanguageContext";

function CompanyIntroSection() {
  const { t, pick } = useLanguage();

  return (
    <section id="company-intro" className="bg-white py-14 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Asymmetric Editorial Split — Clean Integrated Stack on Mobile, Controlled Overlap on Desktop */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              index={t("home.intro.index")}
              eyebrow={t("home.intro.eyebrow")}
              title={t("home.intro.headline")}
            />

            <Reveal
              delay={0.08}
              className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#475569] sm:mt-7 sm:space-y-5 sm:text-base"
            >
              <p>{t("home.intro.p1")}</p>
              <p>{t("home.intro.p2")}</p>
            </Reveal>

            <Reveal delay={0.14} className="mt-7 sm:mt-9">
              <Link
                to="/about"
                className="group inline-flex min-h-[44px] items-center gap-3 border-b-2 border-[#0B192E] pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
              >
                {t("home.intro.link")}
                <DirectionalArrow
                  variant="right"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </Link>
            </Reveal>
          </div>

          {/* Right Editorial Visual + Integrated Mission/Vision Plate */}
          <div className="relative lg:col-span-7">
            <ImageMaskReveal className="aspect-[16/10] w-full bg-[#060D1A]">
              <img
                src={MEDIA.cloudEnterprise}
                alt="SINETS enterprise systems architects reviewing cloud and network topology"
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </ImageMaskReveal>

            <Reveal
              delay={0.16}
              className="relative z-10 bg-[#0B192E] p-6 text-white shadow-[0_24px_54px_-22px_rgba(6,13,26,0.5)] sm:p-8 lg:-mt-16 lg:ms-auto lg:me-8 lg:max-w-xl lg:p-9"
            >
              <div className="sinets-beam mb-5 sm:mb-6" />
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#14C8B8]">
                    {t("home.intro.missionLabel")}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {t("home.intro.mission")}
                  </p>
                </div>
                <div className="border-t border-white/12 pt-5 sm:border-t-0 sm:border-s sm:pt-0 sm:ps-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#1AA3FF]">
                    {t("home.intro.visionLabel")}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {t("home.intro.vision")}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Open Typographic Metric Strip — Crisp 2x2 Hairline Cross on Mobile, 4-Col on Desktop */}
        <Reveal delay={0.1} className="mt-14 border-y border-[#DCE4EE] py-8 sm:mt-20 sm:py-10 lg:mt-28">
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[#DCE4EE] rtl:lg:divide-x-reverse">
            {COMPANY.verifiedStats.map((stat, idx) => (
              <div
                key={stat.label.en}
                className={`${idx % 2 === 1 ? "border-s border-[#DCE4EE] ps-5 lg:border-s-0" : ""} ${
                  idx > 0 ? "lg:ps-10" : ""
                } ${idx < 3 ? "lg:pe-8" : ""}`}
              >
                <p className="bg-gradient-to-r from-[#0B192E] via-[#0066D6] to-[#0D9488] bg-clip-text text-3xl font-light tracking-tight text-transparent min-[375px]:text-4xl sm:text-5xl lg:text-[3.5rem]">
                  <MetricCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569] sm:mt-2 sm:text-xs sm:tracking-[0.16em]">
                  {pick(stat.label)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default CompanyIntroSection;
