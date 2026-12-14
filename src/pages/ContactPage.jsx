import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, User } from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHero from "../components/PageHero";
import { PageTransition, Reveal, SectionHeader } from "../components/MotionPrimitives";
import { COMPANY } from "../data/company";
import { SERVICES } from "../data/services";
import { MEDIA } from "../data/media";
import { useLanguage } from "../context/LanguageContext";

function ContactPage() {
  const { t, pick } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const initialIndustry = searchParams.get("industry") || "";
  const initialProject = searchParams.get("project") || "";
  const intent = searchParams.get("intent") || "";

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService,
    subject: initialProject
      ? `Inquiry regarding ${initialProject}`
      : initialIndustry
      ? `${initialIndustry} Infrastructure Consultation`
      : intent === "consultation"
      ? "Engineering Consultation Request"
      : "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    formData.subject || "Project Consultation — SINETS Solutions"
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.name}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nService: ${formData.service}\n\n${formData.message}`
  );

  return (
    <PageTransition>
      <SeoHead
        title={t("contactPage.seoTitle")}
        description={t("contactPage.seoDesc")}
        path="/contact"
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.contact"), to: "/contact" },
        ]}
      />

      <PageHero
        eyebrow={t("contactPage.eyebrow")}
        title={t("contactPage.title")}
        description={t("contactPage.description")}
        image={MEDIA.heroNetwork}
        breadcrumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.contact"), to: "/contact" },
        ]}
        meta={
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("contactPage.directDesk")}
            </p>
            <p className="mt-1.5 text-base font-semibold text-white" dir="ltr">
              {COMPANY.contact.phoneDisplay}
            </p>
            <p className="text-xs text-slate-300" dir="ltr">
              {COMPANY.contact.email}
            </p>
          </div>
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Direct Contact Channels & Map */}
            <div className="space-y-8 lg:col-span-5">
              <SectionHeader
                index={t("contactPage.channelsIndex")}
                eyebrow={t("contactPage.channelsEyebrow")}
                title={t("contactPage.channelsTitle")}
              />

              <Reveal className="divide-y divide-[#DCE4EE] border-y border-[#DCE4EE]">
                <div className="flex items-start gap-4 py-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0066D6]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D9488]">
                      {t("contactPage.addressLabel")}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-[#0B192E]">
                      {pick(COMPANY.headquarters.street)},
                      <br />
                      {pick(COMPANY.headquarters.city)}, {pick(COMPANY.headquarters.country)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0066D6]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D9488]">
                      {t("contactPage.phoneLabel")}
                    </p>
                    <a
                      href={COMPANY.contact.phoneHref}
                      className="mt-1 block text-sm font-semibold text-[#0B192E] hover:text-[#0066D6]"
                      dir="ltr"
                    >
                      {COMPANY.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0066D6]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D9488]">
                      {t("contactPage.emailLabel")}
                    </p>
                    <a
                      href={COMPANY.contact.emailHref}
                      className="mt-1 block text-sm font-semibold text-[#0B192E] hover:text-[#0066D6]"
                      dir="ltr"
                    >
                      {COMPANY.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0066D6]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D9488]">
                      {t("contactPage.hoursLabel")}
                    </p>
                    <div className="mt-1 space-y-1 text-sm text-[#475569]">
                      {COMPANY.contact.workingHours.map((slot) => (
                        <p key={slot.days.en}>
                          <span className="font-medium text-[#0B192E]">
                            {pick(slot.days)}:
                          </span>{" "}
                          {pick(slot.hours)}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#F4F7FB] p-5">
                  <User className="mt-0.5 h-5 w-5 shrink-0 text-[#0066D6]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0066D6]">
                      {t("contactPage.engineerRole")}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B192E]">
                      {COMPANY.contact.projectEngineer.name}
                    </p>
                    <a
                      href={`mailto:${COMPANY.contact.projectEngineer.email}`}
                      className="mt-0.5 block text-sm text-[#475569] hover:text-[#0066D6]"
                      dir="ltr"
                    >
                      {COMPANY.contact.projectEngineer.email}
                    </a>
                    <a
                      href={COMPANY.contact.projectEngineer.phoneHref}
                      className="mt-0.5 block text-sm text-[#475569] hover:text-[#0066D6]"
                      dir="ltr"
                    >
                      {COMPANY.contact.projectEngineer.phoneDisplay}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="overflow-hidden border border-[#DCE4EE]">
                <iframe
                  title="SINETS Office Location — Dammam, Saudi Arabia"
                  src={COMPANY.headquarters.mapEmbedUrl}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </Reveal>
            </div>

            {/* Bilingual Consultation Form */}
            <div className="lg:col-span-7">
              <Reveal className="border-t-2 border-[#0066D6] bg-[#F4F7FB] p-7 sm:p-10 lg:p-12">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0066D6]">
                  {t("contactPage.formIndex")} / {t("contactPage.formEyebrow")}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[#0B192E] sm:text-3xl">
                  {t("contactPage.formTitle")}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {t("contactPage.formDesc")}
                </p>

                {submitted ? (
                  <div className="mt-8 border-s-2 border-[#0D9488] bg-white p-7 sm:p-8">
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" />
                      <div>
                        <h3 className="text-lg font-semibold text-[#0B192E]">
                          {t("contactPage.readyTitle")}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {t("contactPage.readyDescPrefix")}{" "}
                          <strong className="text-[#0B192E]">{formData.name}</strong>.{" "}
                          {t("contactPage.readyDescSuffix")}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <a
                            href={`mailto:${COMPANY.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                            className="inline-flex items-center gap-2 rounded-[3px] bg-[#0B192E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#0066D6]"
                          >
                            {t("contactPage.sendEmail")}
                          </a>
                          <a
                            href={COMPANY.contact.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-[3px] border border-[#0B192E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B192E] hover:bg-[#0B192E] hover:text-white"
                          >
                            {t("contactPage.sendWhatsapp")}
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="px-4 py-3 text-xs font-semibold text-[#475569] underline hover:text-[#0066D6]"
                          >
                            {t("contactPage.editInquiry")}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                        >
                          {t("contactPage.fullName")}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t("contactPage.fullNamePlaceholder")}
                          className="mt-1.5 w-full rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                        >
                          {t("contactPage.workEmail")}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t("contactPage.workEmailPlaceholder")}
                          className="mt-1.5 w-full rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                        >
                          {t("contactPage.phone")}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={t("contactPage.phonePlaceholder")}
                          dir="ltr"
                          className="mt-1.5 w-full rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-start text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                        >
                          {t("contactPage.company")}
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder={t("contactPage.companyPlaceholder")}
                          className="mt-1.5 w-full rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                        >
                          {t("contactPage.capability")}
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                        >
                          <option value="">{t("contactPage.capabilityPlaceholder")}</option>
                          {SERVICES.map((svc) => (
                            <option key={svc.slug} value={svc.title.en}>
                              {pick(svc.title)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                        >
                          {t("contactPage.subject")}
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder={t("contactPage.subjectPlaceholder")}
                          className="mt-1.5 w-full rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
                      >
                        {t("contactPage.scope")}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t("contactPage.scopePlaceholder")}
                        className="mt-1.5 w-full resize-none rounded-[3px] border border-[#DCE4EE] bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0066D6] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-[3px] bg-[#0B192E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#0066D6]"
                    >
                      <Send className="rtl-flip h-4 w-4 text-[#14C8B8]" />
                      {t("contactPage.submit")}
                    </button>
                  </form>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default ContactPage;
