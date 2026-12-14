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

      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-6 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Official Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="SINETS SOLUTIONS" className="inline-block">
              <BrandLogo surface="dark" size="lg" />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-300/85">
              {t("footer.description")}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#14C8B8]">
              {pick(COMPANY.tagline)}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={COMPANY.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SINETS on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#14C8B8] hover:text-white"
              >
                <FaWhatsapp size={15} />
              </a>
              <a
                href={COMPANY.contact.emailHref}
                aria-label="Email SINETS"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#1AA3FF] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SINETS on LinkedIn"
                title={pick(COMPANY.socialLinks[2].placeholderNote)}
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#1AA3FF] hover:text-white"
              >
                <FaLinkedinIn size={14} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SINETS on Facebook"
                title={pick(COMPANY.socialLinks[3].placeholderNote)}
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-[#1AA3FF] hover:text-white"
              >
                <FaFacebookF size={14} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("footer.companyHeading")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Column */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("footer.capabilitiesHeading")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-slate-300/80 transition-colors hover:text-white"
                  >
                    {pick(svc.title)}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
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

          {/* Headquarters Column */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#14C8B8]">
              {t("footer.hqHeading")}
            </h3>
            <ul className="space-y-4 text-sm text-slate-300/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1AA3FF]" />
                <span>{pick(COMPANY.headquarters.fullAddress)}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#1AA3FF]" />
                <a
                  href={COMPANY.contact.phoneHref}
                  className="transition-colors hover:text-white"
                  dir="ltr"
                >
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#1AA3FF]" />
                <a
                  href={COMPANY.contact.emailHref}
                  className="transition-colors hover:text-white"
                  dir="ltr"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 border-s-2 border-[#14C8B8] bg-white/[0.04] px-4 py-3.5 text-xs">
              <p className="font-mono uppercase tracking-wider text-[#14C8B8]">
                {t("footer.workingHours")}
              </p>
              <p className="mt-1.5 text-slate-200">{t("footer.sunThu")}</p>
              <p className="mt-0.5 text-slate-400">{t("footer.friSat")}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {t("brand.legalName")}. {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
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
