import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { DirectionalArrow, Reveal } from "./MotionPrimitives";
import { COMPANY } from "../data/company";
import { useLanguage } from "../context/LanguageContext";

function ConsultationBanner() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0B192E] py-14 text-white sm:py-20 lg:py-28">
      {/* Lightweight radial orbs instead of expensive mobile blur filters */}
      <div
        aria-hidden="true"
        className="tech-orb-blue pointer-events-none absolute -top-24 end-[-10%] h-[320px] w-[320px] rounded-full sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="tech-orb-teal-violet pointer-events-none absolute -bottom-24 start-[-10%] h-[280px] w-[280px] rounded-full sm:h-[360px] sm:w-[360px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="sinets-beam mb-8 sm:mb-12" />
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="mb-3.5 flex items-center gap-3 sm:mb-4">
              <span className="h-[2px] w-8 bg-gradient-to-r from-[#1AA3FF] via-[#14C8B8] to-[#7C3AED] sm:w-10" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#14C8B8] sm:text-xs">
                {t("ctaBanner.eyebrow")}
              </span>
            </div>
            <h2 className="text-[1.65rem] leading-[1.18] font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1] rtl:leading-[1.26]">
              {t("ctaBanner.title")}
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
              {t("ctaBanner.description")}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end lg:gap-4">
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <Link
                to="/contact?intent=consultation"
                className="btn-tech-primary group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[3px] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white sm:w-auto sm:px-7 sm:py-4"
              >
                <span>{t("ctaBanner.primary")}</span>
                <DirectionalArrow
                  variant="up-right"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href={COMPANY.contact.phoneHref}
                className="touch-press inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[3px] border border-white/22 bg-white/[0.04] px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:border-[#14C8B8] hover:bg-white/[0.08] sm:w-auto sm:py-4"
              >
                <Phone className="h-3.5 w-3.5 text-[#14C8B8]" />
                <span dir="ltr">{COMPANY.contact.phoneDisplay}</span>
              </a>
            </div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400 sm:text-[11px]">
              {t("ctaBanner.hoursLabel")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ConsultationBanner;
