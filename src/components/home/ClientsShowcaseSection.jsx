import { Link } from "react-router-dom";
import { DirectionalArrow, Reveal, SectionHeader } from "../MotionPrimitives";
import { CLIENT_PARTNER_SLOTS } from "../../data/placeholders";
import { useLanguage } from "../../context/LanguageContext";

function ClientsShowcaseSection() {
  const { t, pick } = useLanguage();

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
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
              className="group inline-flex items-center gap-2.5 border-b-2 border-[#0B192E] pb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
            >
              {t("home.clients.viewPage")}
              <DirectionalArrow variant="up-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Architectural Monochrome Hairline Wall (Distinct from Service Cards) */}
        <Reveal delay={0.14} className="mt-14">
          <div className="grid grid-cols-1 border-t border-s border-[#DCE4EE] sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_PARTNER_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="group flex flex-col justify-between border-e border-b border-[#DCE4EE] bg-white p-7 transition-colors hover:bg-[#F4F7FB]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#0066D6]">
                    {slot.monogram}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                    {pick(slot.category)}
                  </span>
                </div>

                <div className="my-8">
                  <p className="text-base font-semibold text-[#0B192E]">
                    {pick(slot.sector)}
                  </p>
                </div>

                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#0D9488]">
                  {pick(slot.label)}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#64748B]">
            {t("home.clients.authorizedNote")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default ClientsShowcaseSection;
