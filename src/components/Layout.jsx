import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { BackToTopButton } from "./MotionPrimitives";
import { useLanguage } from "../context/LanguageContext";

function Layout({ children }) {
  const { pathname } = useLocation();
  const { dir, t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div dir={dir} className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[120] focus:bg-[#0B192E] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        {t("nav.skipToMain")}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}

export default Layout;
