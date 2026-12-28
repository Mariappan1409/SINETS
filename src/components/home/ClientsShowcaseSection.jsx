import { Link } from "react-router-dom";
import { DirectionalArrow, Reveal, SectionHeader } from "../MotionPrimitives";
import { CLIENT_PARTNER_SLOTS } from "../../data/placeholders";
import { useLanguage } from "../../context/LanguageContext";

function ClientsShowcaseSection() {
  const { t, pick } = useLanguage();

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <SectionHeader
              index={t("home.clients.index")}
              eyebrow={t("home.clients.eyebrow")}
              title={t("home.clients.title")}
              description={t("home.clients.description")}
            />
          </div>

          <Reveal delay={0.1} className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              to="/clients"
              className="group inline-flex min-h-[44px] items-center gap-2.5 border-b-2 border-[#0B192E] pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
            >
              {t("home.clients.viewPage")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Architectural Monochrome Hairline Wall — Compact on Mobile, 4-Col on Desktop */}
        <Reveal delay={0.12} className="mt-10 sm:mt-14">
          <div className="grid grid-cols-1 border-t border-s border-[#DCE4EE] min-[480px]:grid-cols-2 lg:grid-cols-4">
            {CLIENT_PARTNER_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="group flex flex-col justify-between border-e border-b border-[#DCE4EE] bg-white p-5 transition-colors hover:bg-[#F4F7FB] sm:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#0066D6]">
                    {slot.monogram}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
                    {pick(slot.category)}
                  </span>
                </div>

                <div className="my-5 sm:my-8">
                  <p className="text-[15px] font-semibold text-[#0B192E] sm:text-base">
                    {pick(slot.sector)}
                  </p>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0D9488] sm:text-[10.5px]">
                  {pick(slot.label)}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#64748B] sm:mt-5">
            {t("home.clients.authorizedNote")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default ClientsShowcaseSection;
