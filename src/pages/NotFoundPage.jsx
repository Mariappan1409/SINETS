import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { DirectionalArrow, PageTransition } from "../components/MotionPrimitives";
import { useLanguage } from "../context/LanguageContext";

function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <SeoHead
        title={`${t("notFound.code")} — ${t("notFound.eyebrow")}`}
        path="/404"
      />
      <section className="tech-grid-light flex min-h-[82vh] items-center justify-center bg-[#F4F7FB] px-6 pt-32 pb-20">
        <div className="max-w-xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0066D6]">
            {t("notFound.code")} &middot; {t("notFound.eyebrow")}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0B192E] sm:text-5xl">
            {t("notFound.title")}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            {t("notFound.description")}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[#0B192E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#0066D6]"
            >
              {t("notFound.homeCta")}
              <DirectionalArrow variant="right" className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-[3px] border border-[#DCE4EE] bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B192E] transition-colors hover:border-[#0066D6] hover:text-[#0066D6]"
            >
              {t("notFound.servicesCta")}
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default NotFoundPage;
