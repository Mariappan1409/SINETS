import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { DirectionalArrow, Reveal } from "./MotionPrimitives";
import { COMPANY } from "../data/company";
import { useLanguage } from "../context/LanguageContext";

function ConsultationBanner() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0B192E] py-20 text-white lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-0 h-[420px] w-[420px] rounded-full bg-[#0066D6]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 start-0 h-[360px] w-[360px] rounded-full bg-[#14C8B8]/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-end gap-12 border-t border-white/12 pt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-gradient-to-r from-[#1AA3FF] to-[#14C8B8]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#14C8B8]">
                {t("ctaBanner.eyebrow")}
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
              {t("ctaBanner.title")}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t("ctaBanner.description")}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <Link
                to="/contact?intent=consultation"
                className="group inline-flex items-center justify-center gap-2.5 rounded-[3px] bg-[#0066D6] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-[#1AA3FF] hover:text-[#060D1A]"
              >
                {t("ctaBanner.primary")}
                <DirectionalArrow
                  variant="up-right"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href={COMPANY.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-[3px] border border-white/20 bg-white/[0.04] px-6 py-4 text-xs font-semibold text-white transition-colors hover:border-[#14C8B8] hover:bg-white/[0.08]"
              >
                <Phone className="h-3.5 w-3.5 text-[#14C8B8]" />
                <span dir="ltr">{COMPANY.contact.phoneDisplay}</span>
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              {t("ctaBanner.hoursLabel")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ConsultationBanner;
