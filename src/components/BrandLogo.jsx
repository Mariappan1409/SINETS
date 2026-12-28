import { MEDIA } from "../data/media";

/**
 * Official SINETS SOLUTIONS logo component.
 * Preserves exact brand proportions across 320px mobile through 4K desktop
 * and maintains crisp contrast against both light and dark surfaces.
 */
function BrandLogo({ surface = "light", size = "md", className = "" }) {
  const heightMap = {
    xs: "h-6 sm:h-7",
    sm: "h-7 sm:h-8",
    md: "h-7 min-[375px]:h-8 sm:h-9 lg:h-10",
    lg: "h-10 sm:h-11 lg:h-12",
  };
  const imgHeight = heightMap[size] || heightMap.md;

  if (surface === "dark") {
    return (
      <span
        className={`inline-flex shrink-0 items-center rounded-[3px] bg-white px-2 py-1 shadow-[0_6px_22px_-8px_rgba(0,0,0,0.45)] ring-1 ring-white/25 transition-all duration-300 sm:px-2.5 sm:py-1.5 ${className}`}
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
    <span className={`inline-flex shrink-0 items-center py-0.5 transition-all duration-300 ${className}`}>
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
