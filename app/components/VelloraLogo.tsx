type VelloraLogoProps = {
  /** light = white mark (dark backgrounds), dark = black mark (light backgrounds) */
  tone?: "light" | "dark";
  className?: string;
  nameClassName?: string;
  markSize?: "sm" | "md";
};

export default function VelloraLogo({
  tone = "light",
  className = "",
  nameClassName = "",
  markSize = "md",
}: VelloraLogoProps) {
  const light = tone === "light";
  const mark =
    markSize === "sm" ? "h-7 w-7 rounded-[7px]" : "h-8 w-8 rounded-lg";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm ${mark}`}>
        <picture className="block h-full w-full">
          <source media="(prefers-reduced-motion: reduce)" srcSet="/vellora-logo.png" />
          <img
            src="/vellora-logo.gif"
            alt="Vellora logo"
            className="h-full w-full object-contain"
          />
        </picture>
      </span>
      <span
        className={`font-bold tracking-[-0.02em] ${
          light ? "text-white" : "text-neutral-950"
        } ${nameClassName || (markSize === "sm" ? "text-[17px]" : "text-[22px]")}`}
        style={{ fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif" }}
      >
        Vellora
      </span>
    </span>
  );
}
