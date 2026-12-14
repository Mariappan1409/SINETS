import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import { PageTransition } from "../components/MotionPrimitives";
import { COMPANY } from "../data/company";
import { useLanguage } from "../context/LanguageContext";

function LegalPage({ type = "privacy" }) {
  const { t, pick } = useLanguage();
  const isPrivacy = type === "privacy";
  const title = isPrivacy ? t("legal.privacyTitle") : t("legal.termsTitle");
  const path = isPrivacy ? "/privacy-policy" : "/terms";
  const sections = isPrivacy ? t("legal.privacySections") : t("legal.termsSections");

  return (
    <PageTransition>
      <SeoHead
        title={`${title} | SINETS SOLUTIONS`}
        description={`${title} — ${t("brand.legalName")}`}
        path={path}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: title, to: path },
        ]}
      />

      <PageHero
        eyebrow={t("legal.eyebrow")}
        title={title}
        description={`${t("brand.legalName")} — ${pick(COMPANY.headquarters.fullAddress)}`}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: title, to: path },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl border-t-2 border-[#0066D6] bg-[#F4F7FB] p-8 sm:p-12">
          <div className="space-y-8 text-sm leading-relaxed text-[#475569]">
            {Array.isArray(sections) &&
              sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="text-xl font-semibold text-[#0B192E]">{sec.heading}</h2>
                  <p className="mt-3">{sec.body}</p>
                </div>
              ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default LegalPage;
