import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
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
  const { lang, setLang, isRTL, dir, t, pick } = useLanguage();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [expandedGroupState, setExpandedGroupState] = useState(null);
  const [dropdownState, setDropdownState] = useState(null);
  const navRef = useRef(null);
  const menuBtnRef = useRef(null);

  const mobileOpen = mobileMenuPath === pathname;
  const expandedMobileGroup =
    expandedGroupState && expandedGroupState.path === pathname
      ? expandedGroupState.key
      : null;
  const activeDropdown =
    dropdownState && dropdownState.path === pathname ? dropdownState.key : null;

  const setMobileOpen = (next) => {
    const shouldOpen = typeof next === "function" ? next(mobileOpen) : next;
    setMobileMenuPath(shouldOpen ? pathname : null);
    if (!shouldOpen) setExpandedGroupState(null);
  };

  const setExpandedMobileGroup = (key) => {
    setExpandedGroupState(key ? { path: pathname, key } : null);
  };

  const setActiveDropdown = (key) => {
    setDropdownState(key ? { path: pathname, key } : null);
  };

  const closeMobileDrawer = () => {
    setMobileMenuPath(null);
    setExpandedGroupState(null);
  };

  // Lightweight rAF-throttled scroll state listener
  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      setScrolled(window.scrollY > 28);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key & desktop outside click handlers
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDropdownState(null);
        if (mobileOpen) {
          closeMobileDrawer();
          menuBtnRef.current?.focus();
        }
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
  }, [mobileOpen]);

  // Lock background scroll reliably while mobile drawer is open, and always restore on close/unmount
  useEffect(() => {
    if (!mobileOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [mobileOpen]);

  const isDarkSurface = isHome && !scrolled;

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
    { label: t("nav.services"), to: "/services", accordion: "services" },
    { label: t("nav.industries"), to: "/industries" },
    { label: t("nav.projects"), to: "/projects", accordion: "projects" },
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

  // Slide direction mirrors properly in RTL vs LTR
  const drawerOffscreenX = isRTL ? "-100%" : "100%";

  const mobileDrawerPortal =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div
                dir={dir}
                className="fixed inset-0 z-[100] xl:hidden"
                role="dialog"
                aria-modal="true"
                aria-label={t("nav.mobileNavTitle")}
                id="mobile-nav-drawer"
              >
                {/* Dimmed Clickable Backdrop Overlay */}
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  onClick={closeMobileDrawer}
                  data-testid="mobile-drawer-overlay"
                  className="fixed inset-0 bg-[#060D1A]/72 backdrop-blur-[2px]"
                  aria-hidden="true"
                />

                {/* Slide-in Drawer Panel anchored to inline-end (right in LTR, left in RTL) */}
                <motion.aside
                  initial={prefersReduced ? false : { x: drawerOffscreenX }}
                  animate={{ x: 0 }}
                  exit={prefersReduced ? undefined : { x: drawerOffscreenX }}
                  transition={{ duration: 0.32, ease: EASE_TECH }}
                  data-testid="mobile-drawer-panel"
                  className="tech-grid-dark fixed inset-y-0 end-0 z-[110] flex w-[min(90vw,400px)] flex-col bg-[#060D1A] text-white shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.65)] rtl:shadow-[20px_0_60px_-15px_rgba(0,0,0,0.65)]"
                >
                  {/* Animated colorful top technology beam */}
                  <div className="sinets-beam w-full shrink-0" />

                  {/* Drawer Header with Official Logo & Close Button */}
                  <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                    <Link
                      to="/"
                      onClick={closeMobileDrawer}
                      aria-label="SINETS SOLUTIONS"
                      className="shrink-0"
                    >
                      <BrandLogo surface="dark" size="sm" />
                    </Link>

                    <button
                      type="button"
                      onClick={closeMobileDrawer}
                      aria-label={t("nav.closeMenu")}
                      data-testid="mobile-drawer-close"
                      className="touch-press inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#14C8B8] hover:text-[#14C8B8]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Drawer Language Bar */}
                  <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#14C8B8]">
                      <Globe className="h-3.5 w-3.5" />
                      {lang === "ar" ? "اللغة" : "Language"}
                    </span>

                    <div
                      role="group"
                      aria-label="Mobile language switcher"
                      className="inline-flex items-center rounded-[3px] border border-white/15 bg-[#0B192E] p-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => setLang("en")}
                        aria-pressed={lang === "en"}
                        className={`rounded-[2px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                          lang === "en"
                            ? "bg-gradient-to-r from-[#0066D6] to-[#14C8B8] text-white"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang("ar")}
                        aria-pressed={lang === "ar"}
                        className={`rounded-[2px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                          lang === "ar"
                            ? "bg-gradient-to-r from-[#0066D6] to-[#14C8B8] text-white"
                            : "text-slate-300 hover:text-white"
                        }`}
                        style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}
                      >
                        العربية
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Navigation Links with Nested Accordions */}
                  <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                    <ul className="divide-y divide-white/10">
                      {mobileNav.map((item, idx) => {
                        const isExpanded = expandedMobileGroup === item.accordion;
                        const isActive =
                          item.to === "/"
                            ? pathname === "/"
                            : pathname === item.to || pathname.startsWith(`${item.to}/`);

                        if (item.accordion) {
                          return (
                            <li key={item.to} className="py-1">
                              <div className="flex items-center justify-between gap-2">
                                <NavLink
                                  to={item.to}
                                  onClick={closeMobileDrawer}
                                  className={`flex flex-1 items-center gap-3.5 py-3 text-base font-medium transition-colors ${
                                    isActive ? "text-[#14C8B8]" : "text-white hover:text-[#1AA3FF]"
                                  }`}
                                >
                                  <span className="font-mono text-[11px] text-[#1AA3FF]/80 tabular-nums">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span>{item.label}</span>
                                </NavLink>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedMobileGroup(isExpanded ? null : item.accordion)
                                  }
                                  aria-expanded={isExpanded}
                                  aria-label={`Toggle ${item.label} submenu`}
                                  data-testid={`mobile-accordion-${item.accordion}`}
                                  className="touch-press inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/12 bg-white/[0.04] text-slate-300 hover:border-[#14C8B8] hover:text-white"
                                >
                                  <ChevronDown
                                    className={`h-4 w-4 transition-transform duration-200 ${
                                      isExpanded ? "rotate-180 text-[#14C8B8]" : ""
                                    }`}
                                  />
                                </button>
                              </div>

                              <AnimatePresence initial={false}>
                                {isExpanded && item.accordion === "services" && (
                                  <motion.div
                                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                                    transition={{ duration: 0.24, ease: EASE_TECH }}
                                    className="overflow-hidden"
                                  >
                                    <div className="mb-3 space-y-4 border-s border-[#1AA3FF]/40 bg-white/[0.03] py-3 ps-4 pe-3">
                                      {serviceGroups.map((group) => (
                                        <div key={group.key}>
                                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#14C8B8]">
                                            {group.label}
                                          </p>
                                          <ul className="mt-1.5 space-y-1">
                                            {group.items.map((svc) => (
                                              <li key={svc.slug}>
                                                <Link
                                                  to={`/services/${svc.slug}`}
                                                  onClick={closeMobileDrawer}
                                                  className="block py-1 text-xs text-slate-300 hover:text-white"
                                                >
                                                  {pick(svc.title)}
                                                </Link>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))}
                                      <Link
                                        to="/services"
                                        onClick={closeMobileDrawer}
                                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#1AA3FF]"
                                      >
                                        {t("nav.allServices")}
                                        <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
                                      </Link>
                                    </div>
                                  </motion.div>
                                )}

                                {isExpanded && item.accordion === "projects" && (
                                  <motion.div
                                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                                    transition={{ duration: 0.24, ease: EASE_TECH }}
                                    className="overflow-hidden"
                                  >
                                    <div className="mb-3 space-y-2 border-s border-[#14C8B8]/40 bg-white/[0.03] py-3 ps-4 pe-3">
                                      {featuredProjects.map((prj) => (
                                        <Link
                                          key={prj.slug}
                                          to={`/projects/${prj.slug}`}
                                          onClick={closeMobileDrawer}
                                          className="block py-1.5"
                                        >
                                          <p className="text-xs font-semibold text-white">
                                            {pick(prj.title)}
                                          </p>
                                          <p className="text-[11px] text-slate-400">
                                            {pick(prj.location)}
                                          </p>
                                        </Link>
                                      ))}
                                      <Link
                                        to="/projects"
                                        onClick={closeMobileDrawer}
                                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#14C8B8]"
                                      >
                                        {t("nav.allCaseStudies")}
                                        <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
                                      </Link>
                                    </div>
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
                              onClick={closeMobileDrawer}
                              className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                                isActive ? "text-[#14C8B8]" : "text-white hover:text-[#1AA3FF]"
                              }`}
                            >
                              <span className="flex items-center gap-3.5">
                                <span className="font-mono text-[11px] text-[#1AA3FF]/80 tabular-nums">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                {item.label}
                              </span>
                              <DirectionalArrow
                                variant="up-right"
                                className="h-4 w-4 text-slate-400"
                              />
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>

                    {/* Drawer Action CTAs */}
                    <div className="mt-6 space-y-3">
                      <Link
                        to="/contact?intent=consultation"
                        onClick={closeMobileDrawer}
                        className="btn-tech-primary flex w-full items-center justify-center gap-2 rounded-[3px] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                      >
                        {t("nav.ctaFull")}
                        <DirectionalArrow variant="up-right" className="h-4 w-4" />
                      </Link>
                      <a
                        href={COMPANY.contact.phoneHref}
                        className="touch-press flex w-full items-center justify-center gap-2 rounded-[3px] border border-white/18 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white hover:border-[#14C8B8]"
                        dir="ltr"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#14C8B8]" />
                        {COMPANY.contact.phoneDisplay}
                      </a>
                    </div>

                    {/* Dammam HQ Info */}
                    <div className="mt-6 border-t border-white/10 pt-5 text-xs text-slate-400">
                      <p className="font-mono uppercase tracking-wider text-[#14C8B8]">
                        {t("brand.hqLabel")}
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-300">
                        {pick(COMPANY.headquarters.fullAddress)}
                      </p>
                      <p className="mt-1 text-slate-400" dir="ltr">
                        {COMPANY.contact.email}
                      </p>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isDarkSurface
            ? "border-b border-white/10 bg-[#060D1A]/75 backdrop-blur-md"
            : "border-b border-[#DCE4EE] bg-white/96 shadow-[0_8px_30px_-14px_rgba(6,13,26,0.12)] backdrop-blur-md"
        }`}
      >
        <nav
          aria-label={t("nav.primaryLabel")}
          className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:gap-4 sm:px-6 xl:px-10"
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
                            className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#0066D6] via-[#14C8B8] to-[#7C3AED]"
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
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#0066D6] via-[#14C8B8] to-[#7C3AED]"
                      />
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Right Utility Cluster: Mobile-compact Language Toggle, Desktop Segmented Switcher, CTA & Hamburger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Compact Mobile Single-Tap Language Toggle (fits effortlessly even on 320px!) */}
            <button
              type="button"
              onClick={() => setLang(isRTL ? "en" : "ar")}
              aria-label={t("nav.switchLanguage")}
              data-testid="mobile-lang-toggle"
              className={`touch-press inline-flex h-10 items-center gap-1.5 rounded-[3px] border px-2.5 text-xs font-semibold transition-colors sm:hidden ${
                isDarkSurface
                  ? "border-white/20 bg-white/8 text-white hover:border-[#14C8B8]"
                  : "border-[#DCE4EE] bg-[#F4F7FB] text-[#0B192E] hover:border-[#0066D6]"
              }`}
              style={!isRTL ? { fontFamily: '"IBM Plex Sans Arabic", sans-serif' } : undefined}
            >
              <Globe className="h-3.5 w-3.5 text-[#14C8B8]" />
              <span>{isRTL ? "EN" : "عربي"}</span>
            </button>

            {/* Tablet & Desktop Segmented EN / عربي Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className={`hidden items-center rounded-[3px] border p-0.5 text-xs font-semibold transition-colors sm:inline-flex ${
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
              className={`hidden items-center gap-2 rounded-[3px] px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all md:inline-flex ${
                isDarkSurface
                  ? "btn-tech-primary text-white"
                  : "bg-[#0B192E] text-white hover:bg-[#0066D6]"
              }`}
            >
              <span>{t("nav.cta")}</span>
              <DirectionalArrow variant="up-right" className="h-3.5 w-3.5" />
            </Link>

            {/* Mobile Hamburger Menu Button — Comfortable 44px Touch Target */}
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              data-testid="mobile-menu-trigger"
              className={`touch-press inline-flex h-11 w-11 items-center justify-center rounded-[3px] border transition-colors xl:hidden ${
                isDarkSurface
                  ? "border-white/22 bg-white/[0.06] text-white hover:border-[#14C8B8]"
                  : "border-[#DCE4EE] bg-[#F4F7FB] text-[#0B192E] hover:border-[#0066D6]"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Portal-mounted Mobile Navigation Drawer (outside <header> backdrop-filter containing block) */}
      {mobileDrawerPortal}
    </>
  );
}

export default Navbar;
