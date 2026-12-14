import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Globe, Menu, Phone, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { DirectionalArrow } from "./MotionPrimitives";
import { COMPANY } from "../data/company";
import { SERVICE_CATEGORIES, SERVICES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { useLanguage } from "../context/LanguageContext";
import { EASE_TECH } from "../utils/motion";

function Navbar() {
  const { pathname } = useLocation();
  const { lang, setLang, isRTL, t, pick } = useLanguage();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [dropdownState, setDropdownState] = useState(null);
  const navRef = useRef(null);

  const mobileOpen = mobileMenuPath === pathname;
  const activeDropdown =
    dropdownState && dropdownState.path === pathname ? dropdownState.key : null;

  const setMobileOpen = (next) => {
    const shouldOpen = typeof next === "function" ? next(mobileOpen) : next;
    setMobileMenuPath(shouldOpen ? pathname : null);
  };

  const setActiveDropdown = (key) => {
    setDropdownState(key ? { path: pathname, key } : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDropdownState(null);
        setMobileMenuPath(null);
      }
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setDropdownState(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Transparent midnight glass over initial dark homepage hero; crisp white glass on scroll/inner pages
  const isDarkSurface = isHome && !scrolled && !mobileOpen;

  const desktopNav = [
    { label: lang === "ar" ? "من نحن" : "About", to: "/about" },
    { label: t("nav.services"), to: "/services", hasDropdown: "services" },
    { label: t("nav.industries"), to: "/industries" },
    { label: t("nav.projects"), to: "/projects", hasDropdown: "projects" },
    { label: lang === "ar" ? "العملاء" : "Clients", to: "/clients" },
    { label: lang === "ar" ? "الأخبار" : "Insights", to: "/news" },
    { label: t("nav.careers"), to: "/careers" },
  ];

  const mobileNav = [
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

  const serviceGroups = SERVICE_CATEGORIES.filter((c) => c.key !== "All").map((cat) => ({
    key: cat.key,
    label: pick(cat),
    items: SERVICES.filter((s) => s.categoryKey === cat.key),
  }));

  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isDarkSurface
          ? "border-b border-white/10 bg-[#060D1A]/65 backdrop-blur-md"
          : "border-b border-[#DCE4EE] bg-white/95 shadow-[0_8px_30px_-14px_rgba(6,13,26,0.12)] backdrop-blur-md"
      }`}
    >
      <nav
        aria-label={t("nav.primaryLabel")}
        className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 xl:px-10"
      >
        {/* Official SINETS Logo */}
        <Link
          to="/"
          aria-label="SINETS SOLUTIONS"
          className="shrink-0 focus-visible:outline-[#1AA3FF]"
        >
          <BrandLogo surface={isDarkSurface ? "dark" : "light"} size="md" />
        </Link>

        {/* Balanced Desktop Primary Navigation */}
        <ul className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {desktopNav.map((item) => {
            const isActive =
              item.to === "/"
                ? pathname === "/"
                : pathname === item.to || pathname.startsWith(`${item.to}/`);

            if (item.hasDropdown) {
              const isOpen = activeDropdown === item.hasDropdown;
              return (
                <li
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.hasDropdown)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="flex items-center gap-0.5">
                    <NavLink
                      to={item.to}
                      className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                        isDarkSurface
                          ? isActive
                            ? "text-white"
                            : "text-slate-300 hover:text-white"
                          : isActive
                          ? "text-[#0066D6]"
                          : "text-[#0F172A]/80 hover:text-[#0066D6]"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="sinets-nav-indicator"
                          transition={{ duration: 0.28, ease: EASE_TECH }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#0066D6] to-[#14C8B8]"
                        />
                      )}
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-label={item.label}
                      onClick={() => setActiveDropdown(isOpen ? null : item.hasDropdown)}
                      className={`p-1 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      } ${isDarkSurface ? "text-slate-300" : "text-slate-500"}`}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isOpen && item.hasDropdown === "services" && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: EASE_TECH }}
                        className="absolute top-full start-1/2 mt-2 w-[740px] -translate-x-1/2 border border-[#DCE4EE] bg-white p-6 text-start shadow-[0_28px_60px_-20px_rgba(6,13,26,0.22)] rtl:translate-x-1/2"
                      >
                        <div className="sinets-beam mb-5" />
                        <div className="mb-5 flex items-center justify-between border-b border-[#EAF0F7] pb-3.5">
                          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#475569]">
                            {t("nav.servicesDropdownTag")}
                          </span>
                          <Link
                            to="/services"
                            onClick={() => setActiveDropdown(null)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066D6] transition-colors hover:text-[#0B192E]"
                          >
                            {t("nav.allServices")}
                            <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          {serviceGroups.map((group) => (
                            <div key={group.key}>
                              <p className="mb-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0D9488]">
                                {group.label}
                              </p>
                              <ul className="space-y-1.5">
                                {group.items.map((svc) => (
                                  <li key={svc.slug}>
                                    <Link
                                      to={`/services/${svc.slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="block py-0.5 text-[13px] font-medium text-[#0F172A]/85 transition-colors hover:text-[#0066D6]"
                                    >
                                      {pick(svc.title)}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {isOpen && item.hasDropdown === "projects" && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: EASE_TECH }}
                        className="absolute top-full start-0 mt-2 w-[360px] border border-[#DCE4EE] bg-white p-5 text-start shadow-[0_28px_60px_-20px_rgba(6,13,26,0.22)]"
                      >
                        <div className="sinets-beam mb-4" />
                        <p className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
                          {t("nav.projectsDropdownTag")}
                        </p>
                        <ul className="divide-y divide-[#EAF0F7]">
                          {featuredProjects.map((prj) => (
                            <li key={prj.slug}>
                              <Link
                                to={`/projects/${prj.slug}`}
                                onClick={() => setActiveDropdown(null)}
                                className="group flex items-center justify-between py-2.5 text-[13px] transition-colors"
                              >
                                <div>
                                  <p className="font-semibold text-[#0F172A] group-hover:text-[#0066D6]">
                                    {pick(prj.title)}
                                  </p>
                                  <p className="text-[11px] text-[#64748B]">
                                    {pick(prj.location)} &middot; {pick(prj.category)}
                                  </p>
                                </div>
                                <DirectionalArrow
                                  variant="up-right"
                                  className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-[#0066D6]"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to="/projects"
                          onClick={() => setActiveDropdown(null)}
                          className="mt-3 flex items-center justify-between border-t border-[#DCE4EE] pt-3 text-xs font-semibold text-[#0066D6] hover:text-[#0B192E]"
                        >
                          {t("nav.allCaseStudies")}
                          <DirectionalArrow variant="right" className="h-3.5 w-3.5" />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                    isDarkSurface
                      ? isActive
                        ? "text-white"
                        : "text-slate-300 hover:text-white"
                      : isActive
                      ? "text-[#0066D6]"
                      : "text-[#0F172A]/80 hover:text-[#0066D6]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="sinets-nav-indicator"
                      transition={{ duration: 0.28, ease: EASE_TECH }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#0066D6] to-[#14C8B8]"
                    />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Right Utility Cluster: Language Switcher + CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Bilingual EN / AR Segmented Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center rounded-[3px] border p-0.5 text-xs font-semibold transition-colors ${
              isDarkSurface
                ? "border-white/18 bg-white/8 text-slate-300"
                : "border-[#DCE4EE] bg-[#F4F7FB] text-[#475569]"
            }`}
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-[2px] px-2.5 py-1.5 text-[11.5px] transition-all ${
                lang === "en"
                  ? isDarkSurface
                    ? "bg-white text-[#060D1A] shadow-xs"
                    : "bg-[#0B192E] text-white shadow-xs"
                  : isDarkSurface
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ar")}
              aria-pressed={lang === "ar"}
              className={`rounded-[2px] px-2.5 py-1.5 text-[12px] transition-all ${
                lang === "ar"
                  ? isDarkSurface
                    ? "bg-white text-[#060D1A] shadow-xs"
                    : "bg-[#0B192E] text-white shadow-xs"
                  : isDarkSurface
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
              style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}
            >
              عربي
            </button>
          </div>

          {/* Primary Consultation CTA */}
          <Link
            to="/contact?intent=consultation"
            className={`hidden items-center gap-2 rounded-[3px] px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all sm:inline-flex ${
              isDarkSurface
                ? "bg-[#0066D6] text-white hover:bg-[#1AA3FF] hover:text-[#060D1A]"
                : "bg-[#0B192E] text-white hover:bg-[#0066D6]"
            }`}
          >
            <span>{t("nav.cta")}</span>
            <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[3px] border transition-colors xl:hidden ${
              isDarkSurface
                ? "border-white/20 text-white hover:border-[#14C8B8]"
                : "border-[#DCE4EE] text-[#0F172A] hover:border-[#0066D6]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Choreographed Full-Height Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_TECH }}
            className="tech-grid-dark fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-[#060D1A] text-white xl:hidden"
          >
            <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-between px-6 py-8">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14C8B8]">
                    {t("nav.mobileNavTitle")} &mdash; {t("brand.name")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLang(isRTL ? "en" : "ar")}
                    className="inline-flex items-center gap-2 rounded-[3px] border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#14C8B8]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#14C8B8]" />
                    {isRTL ? "English" : "العربية"}
                  </button>
                </div>

                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {mobileNav.map((item, idx) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between py-4 text-lg font-medium transition-colors ${
                            isActive ? "text-[#14C8B8]" : "text-white hover:text-[#1AA3FF]"
                          }`
                        }
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs text-[#1AA3FF]/80 tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </span>
                        <DirectionalArrow variant="up-right" className="h-4 w-4 text-[#14C8B8]" />
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <Link
                    to="/contact?intent=consultation"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-[3px] bg-[#0066D6] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1AA3FF] hover:text-[#060D1A]"
                  >
                    {t("nav.ctaFull")}
                    <DirectionalArrow variant="up-right" className="h-4 w-4" />
                  </Link>
                  <a
                    href={COMPANY.contact.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-[3px] border border-white/20 px-6 py-3.5 text-xs font-semibold text-white hover:border-[#14C8B8]"
                    dir="ltr"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#14C8B8]" />
                    {COMPANY.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
                <p className="font-mono uppercase tracking-widest text-[#14C8B8]">
                  {t("brand.hqLabel")}
                </p>
                <p className="mt-1.5 text-slate-300">{pick(COMPANY.headquarters.fullAddress)}</p>
                <p className="mt-1 text-slate-400" dir="ltr">
                  {COMPANY.contact.email}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
