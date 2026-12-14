import { Reveal, SectionHeader } from "../MotionPrimitives";
import { COMPANY } from "../../data/company";
import { useLanguage } from "../../context/LanguageContext";

function WhyChooseUsSection() {
  const { t, pick } = useLanguage();

  return (
    <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Sticky Editorial Title Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionHeader
              index={t("home.why.index")}
              eyebrow={t("home.why.eyebrow")}
              title={t("home.why.title")}
              description={t("home.why.description")}
            />
          </div>

          {/* Minimalist Swiss Typographic Commitments — Zero Boxes */}
          <div className="lg:col-span-8">
            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {COMPANY.strengths.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={Math.min(idx * 0.04, 0.24)}
                  className="border-t border-[#CBD5E1] pt-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-[#0066D6] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="text-lg font-semibold text-[#0B192E]">
                      {pick(item.title)}
                    </h3>
                  </div>
                  <p className="mt-3 ps-8 text-sm leading-relaxed text-[#475569]">
                    {pick(item.description)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
