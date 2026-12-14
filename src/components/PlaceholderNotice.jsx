import { ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function PlaceholderNotice({ compact = false, note }) {
  const { t } = useLanguage();

  return (
    <div
      role="note"
      className={`border-s-2 border-[#0066D6] bg-[#F4F7FB] text-[#0F172A] ${
        compact ? "px-4 py-3 text-xs" : "p-5 text-sm"
      }`}
    >
      <div className="flex items-start gap-3">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-[#0066D6]"
          aria-hidden="true"
        />
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B192E]">
            {t("placeholder.title")}
          </p>
          <p className="mt-1 leading-relaxed text-[#475569]">
            {note || t("placeholder.description")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default PlaceholderNotice;
