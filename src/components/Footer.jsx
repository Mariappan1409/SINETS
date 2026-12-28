import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import BrandLogo from "./BrandLogo";
import { DirectionalArrow } from "./MotionPrimitives";
import { COMPANY } from "../data/company";
import { SERVICES } from "../data/services";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t, pick } = useLanguage();

  const navLinks = [
    { label: t("nav.home"), to: "/" },
    { label: t("nav.about"), to: "/about" },
    { label: t("nav.services"), to: "/services" },
    { label: t("nav.industries"), to: "/industries" },
    { label: t("nav.projects"), to: "/projects" },
    { label: t("nav.clients"), to: "/clients" },
    { label: t("nav.news"), to: "/news" },
    { label: t("nav.careers"), to: "/careers" },
    { label: t("nav.contact"), to: "/contact" },
  ];

  const featuredServices = SERVICES.slice(0, 8);

  return (
    <footer className="tech-grid-dark relative bg-[#060D1A] text-white">
      <div className="sinets-beam w-full" />

      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-10 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Official Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="SINETS SOLUTIONS" className="inline-block">
              <BrandLogo surface="dark" size="lg" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/85">
              {t("footer.description")}
            </p>
            <p className="mt-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#14C8B8]">
              {pick(COMPANY.tagline)}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SINETS on WhatsApp"
                className="touch-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#14C8B8] hover:text-white"
              >
                <FaWhatsapp size={16} />
              </a>
              <a
                href={COMPANY.contact.emailHref}
                aria-label="Email SINETS"
                className="touch-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#1AA3FF] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SINETS on LinkedIn"
                title={pick(COMPANY.socialLinks[2].placeholderNote)}
                className="touch-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#1AA3FF] hover:text-white"
              >
                <FaLinkedinIn size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SINETS on Facebook"
                title={pick(COMPANY.socialLinks[3].placeholderNote)}
                className="touch-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#1AA3FF] hover:text-white"
              >
                <FaFacebookF size={15} />
              </a>
            </div>
          </div>

          {/* Mobile 2-Column Compact Links Block (Navigation + Capabilities side-by-side) */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-5 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#14C8B8] sm:mb-5 sm:text-xs">
                {t("footer.companyHeading")}
              </h3>
              <ul className="space-y-2.5 text-[13.5px] sm:text-sm">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-block py-0.5 text-slate-300/85 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#14C8B8] sm:mb-5 sm:text-xs">
                {t("footer.capabilitiesHeading")}
              </h3>
              <ul className="space-y-2.5 text-[13.5px] sm:text-sm">
                {featuredServices.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-block py-0.5 text-slate-300/85 transition-colors hover:text-white"
                    >
                      {pick(svc.title)}
                    </Link>
                  </li>
                ))}
                <li className="pt-1.5">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1AA3FF] transition-colors hover:text-[#14C8B8]"
                  >
                    {t("footer.viewAllServices")}
                    <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Headquarters Column */}
          <div className="border-t border-white/10 pt-8 lg:col-span-3 lg:border-t-0 lg:pt-0">
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#14C8B8] sm:mb-5 sm:text-xs">
              {t("footer.hqHeading")}
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1AA3FF]" />
                <span>{pick(COMPANY.headquarters.fullAddress)}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#1AA3FF]" />
                <a
                  href={COMPANY.contact.phoneHref}
                  className="py-0.5 transition-colors hover:text-white"
                  dir="ltr"
                >
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#1AA3FF]" />
                <a
                  href={COMPANY.contact.emailHref}
                  className="min-w-0 break-all py-0.5 transition-colors hover:text-white"
                  dir="ltr"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 border-s-2 border-[#14C8B8] bg-white/[0.04] px-4 py-3 text-xs">
              <p className="font-mono uppercase tracking-wider text-[#14C8B8]">
                {t("footer.workingHours")}
              </p>
              <p className="mt-1.5 text-slate-200">{t("footer.sunThu")}</p>
              <p className="mt-0.5 text-slate-400">{t("footer.friSat")}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:mt-14 sm:flex-row sm:items-center sm:pt-8">
          <p className="leading-relaxed">
            &copy; {new Date().getFullYear()} {t("brand.legalName")}. {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="py-1 transition-colors hover:text-white">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="py-1 transition-colors hover:text-white">
              {t("footer.terms")}
            </Link>
            <span className="font-mono text-[11px] text-[#14C8B8]/85">
              {t("footer.locationTag")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
