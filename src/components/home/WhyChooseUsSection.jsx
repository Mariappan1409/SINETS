import { Reveal, SectionHeader } from "../MotionPrimitives";
import { COMPANY } from "../../data/company";
import { useLanguage } from "../../context/LanguageContext";

const INDEX_ACCENTS = [
  "text-[#0066D6]",
  "text-[#0A7AE8]",
  "text-[#0D9488]",
  "text-[#7C3AED]",
];

function WhyChooseUsSection() {
  const { t, pick } = useLanguage();

  return (
    <section className="border-t border-[#DCE4EE] bg-[#F4F7FB] py-14 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Title Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionHeader
              index={t("home.why.index")}
              eyebrow={t("home.why.eyebrow")}
              title={t("home.why.title")}
              description={t("home.why.description")}
            />
          </div>

          {/* Swiss Typographic Commitments — Clean Hairline Rows on Mobile, 2-Col on sm+ */}
          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-10 lg:gap-x-12">
              {COMPANY.strengths.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={Math.min(idx * 0.04, 0.2)}
                  className="border-t border-[#CBD5E1] pt-5 sm:pt-6"
                >
                  <div className="flex items-baseline gap-3.5 sm:gap-4">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        INDEX_ACCENTS[idx % INDEX_ACCENTS.length]
                      }`}
                    >
                      {item.index}
                    </span>
                    <h3 className="text-base font-semibold text-[#0B192E] sm:text-lg">
                      {pick(item.title)}
                    </h3>
                  </div>
                  <p className="mt-2 ps-7 text-sm leading-relaxed text-[#475569] sm:mt-3 sm:ps-8">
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
