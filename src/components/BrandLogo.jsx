import { MEDIA } from "../data/media";

/**
 * Official SINETS SOLUTIONS logo component.
 * Always renders the authentic company logo image while preserving its exact
 * aspect ratio and ensuring crisp legibility over both light and dark surfaces.
 */
function BrandLogo({ surface = "light", size = "md", className = "" }) {
  const heightMap = {
    sm: "h-8",
    md: "h-9 sm:h-10",
    lg: "h-11 sm:h-12",
  };
  const imgHeight = heightMap[size] || heightMap.md;

  if (surface === "dark") {
    return (
      <span
        className={`inline-flex items-center rounded-[3px] bg-white px-2.5 py-1.5 shadow-[0_6px_22px_-8px_rgba(0,0,0,0.45)] ring-1 ring-white/25 transition-all duration-300 ${className}`}
      >
        <img
          src={MEDIA.sinetsLogo}
          alt="SINETS — Smart Integration & Network Solutions"
          className={`${imgHeight} w-auto max-w-none object-contain select-none`}
          decoding="async"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center py-0.5 transition-all duration-300 ${className}`}>
      <img
        src={MEDIA.sinetsLogo}
        alt="SINETS — Smart Integration & Network Solutions"
        className={`${imgHeight} w-auto max-w-none object-contain mix-blend-multiply select-none`}
        decoding="async"
      />
    </span>
  );
}

export default BrandLogo;
