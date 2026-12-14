import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

function Breadcrumbs({ items = [], dark = false }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider uppercase">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.to || item.label} className="flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight
                  className={`rtl-flip h-3.5 w-3.5 ${
                    dark ? "text-[#14C8B8]/70" : "text-slate-400"
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span
                  aria-current="page"
                  className={
                    dark ? "font-medium text-[#14C8B8]" : "font-semibold text-[#0066D6]"
                  }
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    dark
                      ? "text-slate-300/80 hover:text-white"
                      : "text-slate-500 hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
