import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import PlaceholderNotice from "../components/PlaceholderNotice";
import ConsultationBanner from "../components/ConsultationBanner";
import {
  DirectionalArrow,
  PageTransition,
  Reveal,
} from "../components/MotionPrimitives";
import { NEWS_CATEGORIES, NEWS_ITEMS } from "../data/placeholders";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function NewsPage() {
  const { t, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleItems = useMemo(() => {
    if (activeCategory === "All") return NEWS_ITEMS;
    return NEWS_ITEMS.filter((n) => n.categoryKey === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      <SeoHead
        title={t("newsPage.seoTitle")}
        description={t("newsPage.seoDesc")}
        path="/news"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.news"), to: "/news" },
        ]}
      />

      <PageHero
        eyebrow={t("newsPage.eyebrow")}
        title={t("newsPage.title")}
        description={t("newsPage.description")}
        image={MEDIA.smartElvCommand}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.news"), to: "/news" },
        ]}
      />

      {/* Editorial Magazine Ledger */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <PlaceholderNotice />

          <div className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto pb-2">
            {NEWS_CATEGORIES.map((cat) => {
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

          <div className="mt-10 divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0066D6]">
                      {pick(item.category)}
                    </span>
                    <p className="mt-2 font-mono text-xs text-[#64748B]">
                      {pick(item.dateLabel)}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#0D9488]">
                      {pick(item.readTime)}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <h2 className="text-xl font-semibold tracking-tight text-[#0B192E] sm:text-2xl">
                      {pick(item.title)}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#475569]">
                      {pick(item.excerpt)}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.topics.map((topic) => (
                        <span
                          key={topic.en}
                          className="border border-[#DCE4EE] bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[#475569]"
                        >
                          {pick(topic)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start lg:col-span-2 lg:justify-end">
                    <Link
                      to="/contact?intent=consultation"
                      className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#0066D6] hover:text-[#0B192E]"
                    >
                      {t("newsPage.readMore")}
                      <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 grid items-center gap-8 bg-[#F4F7FB] p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-semibold text-[#0B192E]">
                {t("newsPage.subscribeTitle")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                {t("newsPage.subscribeDesc")}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/contact?intent=consultation"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#0066D6]"
              >
                {t("nav.ctaFull")}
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

export default NewsPage;
