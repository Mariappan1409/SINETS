import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import PlaceholderNotice from "../components/PlaceholderNotice";
import ConsultationBanner from "../components/ConsultationBanner";
import {
  DirectionalArrow,
  MetricCounter,
  PageTransition,
  Reveal,
  SectionHeader,
} from "../components/MotionPrimitives";
import { COMPANY } from "../data/company";
import { CLIENT_CATEGORIES, CLIENT_PARTNER_SLOTS } from "../data/placeholders";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function ClientsPage() {
  const { t, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSlots = useMemo(() => {
    if (activeCategory === "All") return CLIENT_PARTNER_SLOTS;
    return CLIENT_PARTNER_SLOTS.filter((s) => s.categoryKey === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      <SeoHead
        title={t("clientsPage.seoTitle")}
        description={t("clientsPage.seoDesc")}
        path="/clients"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.clients"), to: "/clients" },
        ]}
      />

      <PageHero
        eyebrow={t("clientsPage.eyebrow")}
        title={t("clientsPage.title")}
        description={t("clientsPage.description")}
        image={MEDIA.wirelessCampus}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.clients"), to: "/clients" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("clientsPage.statsContext")}
            </p>
            <p className="mt-1 text-2xl font-light text-white" dir="ltr">
              80+ / 150+
            </p>
          </div>
        }
      />

      {/* Verified Metrics Strip */}
      <section className="border-b border-[#DCE4EE] bg-[#F4F7FB]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-[#DCE4EE] rtl:lg:divide-x-reverse">
            {COMPANY.verifiedStats.map((stat, idx) => (
              <div key={stat.label.en} className={idx > 0 ? "lg:ps-10" : ""}>
                <p className="text-4xl font-light tracking-tight text-[#0B192E] sm:text-5xl">
                  <MetricCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#475569]">
                  {pick(stat.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monochrome Hairline Client & Technology Alliance Wall */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            index="01"
            eyebrow={t("clientsPage.eyebrow")}
            title={t("clientsPage.ecosystemTitle")}
            description={t("clientsPage.ecosystemDesc")}
          />

          <div className="mt-8">
            <PlaceholderNotice />
          </div>

          {/* Filter Strip */}
          <div className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto pb-2">
            {CLIENT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`touch-press min-h-[40px] shrink-0 rounded-[3px] px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 ${
                    active
                      ? "bg-[#0B192E] text-white"
                      : "bg-[#F4F7FB] text-[#475569] hover:text-[#0066D6]"
                  }`}
                >
                  {pick(cat)}
                </button>
              );
            })}
          </div>

          {/* Architectural Hairline Wall */}
          <div className="mt-8 grid grid-cols-1 border-t border-s border-[#DCE4EE] sm:grid-cols-2 lg:grid-cols-4">
            {filteredSlots.map((slot) => (
              <Reveal
                key={slot.id}
                y={12}
                className="flex flex-col justify-between border-e border-b border-[#DCE4EE] bg-white p-7 transition-colors hover:bg-[#F4F7FB]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#0066D6]">
                      {slot.monogram}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                      {pick(slot.category)}
                    </span>
                  </div>

                  <h3 className="mt-6 text-base font-semibold text-[#0B192E]">
                    {pick(slot.sector)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {pick(slot.description)}
                  </p>
                </div>

                <p className="mt-8 border-t border-[#EAF0F7] pt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#0D9488]">
                  {pick(slot.label)}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Partnership / Pre-Qualification Band */}
          <Reveal className="mt-16 grid items-center gap-8 border-t border-[#DCE4EE] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-semibold text-[#0B192E] sm:text-3xl">
                {t("clientsPage.partnerCtaTitle")}
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                {t("clientsPage.partnerCtaDesc")}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/contact?intent=consultation"
                className="inline-flex items-center gap-2.5 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#0066D6]"
              >
                {t("clientsPage.partnerCtaBtn")}
                <DirectionalArrow variant="up-right" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ConsultationBanner />
    </PageTransition>
  );
}

export default ClientsPage;
