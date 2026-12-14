import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

const SITE_URL = "https://www.sinetsolutions.com";
const DEFAULT_TITLE = {
  en: "SINETS SOLUTIONS | Enterprise IT Infrastructure, Networking & Cyber Security — Saudi Arabia",
  ar: "سينتس للحلول التقنية | البنية التحتية لتقنية المعلومات والشبكات والأمن السيبراني — السعودية",
};
const DEFAULT_DESCRIPTION = {
  en: "SMART INTEGRATION & NETWORK SOLUTIONS (SINETS) delivers enterprise IT infrastructure, network engineering, cloud, cyber security, and smart ELV systems from Dammam across Saudi Arabia.",
  ar: "تقدّم شركة الحلول الذكية للتكامل والشبكات (SINETS) البنية التحتية لتقنية المعلومات وهندسة الشبكات والسحابة والأمن السيبراني وأنظمة ELV الذكية من الدمام إلى جميع أنحاء المملكة العربية السعودية.",
};

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/**
 * Bilingual SEO controller: updates document title, meta description,
 * canonical URL, hreflang alternates (en, ar, x-default), Open Graph,
 * Twitter Card metadata, and route-level JSON-LD structured data.
 */
function SeoHead({
  title,
  description,
  path = "/",
  type = "website",
  keywords,
  structuredData,
  breadcrumbs,
}) {
  const { lang } = useLanguage();

  useEffect(() => {
    const resolvedTitle = title || DEFAULT_TITLE[lang];
    const resolvedDescription = description || DEFAULT_DESCRIPTION[lang];
    const brandSuffix = lang === "ar" ? "سينتس — السعودية" : "SINETS SOLUTIONS — Saudi Arabia";
    const hasBrand = resolvedTitle.includes("SINETS") || resolvedTitle.includes("سينتس");
    const fullTitle = hasBrand ? resolvedTitle : `${resolvedTitle} | ${brandSuffix}`;

    const cleanPath = path === "/" ? "/" : path;
    const enUrl = `${SITE_URL}${cleanPath}`;
    const arUrl = `${SITE_URL}${cleanPath}?lang=ar`;
    const canonicalUrl = lang === "ar" ? arUrl : enUrl;

    document.title = fullTitle;
    upsertMeta("name", "description", resolvedDescription);
    if (keywords) {
      upsertMeta("name", "keywords", keywords);
    }

    // Canonical + Bilingual hreflang links
    upsertLink('link[rel="canonical"]', { rel: "canonical", href: canonicalUrl });
    upsertLink('link[rel="alternate"][hreflang="en"]', {
      rel: "alternate",
      hreflang: "en",
      href: enUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="ar"]', {
      rel: "alternate",
      hreflang: "ar",
      href: arUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="x-default"]', {
      rel: "alternate",
      hreflang: "x-default",
      href: enUrl,
    });

    // Open Graph
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", resolvedDescription);
    upsertMeta("property", "og:locale", lang === "ar" ? "ar_SA" : "en_SA");
    upsertMeta("property", "og:locale:alternate", lang === "ar" ? "en_SA" : "ar_SA");

    // Twitter / X
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", resolvedDescription);

    // Route-level JSON-LD
    const existingScript = document.getElementById("route-jsonld");
    if (existingScript) {
      existingScript.remove();
    }

    const graph = [];
    if (structuredData) {
      graph.push(structuredData);
    }
    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: crumb.label,
          item: `${SITE_URL}${crumb.to}${lang === "ar" ? "?lang=ar" : ""}`,
        })),
      });
    }

    if (graph.length > 0) {
      const script = document.createElement("script");
      script.id = "route-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(graph.length === 1 ? graph[0] : graph);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById("route-jsonld");
      if (s) s.remove();
    };
  }, [title, description, path, type, keywords, structuredData, breadcrumbs, lang]);

  return null;
}

export default SeoHead;
