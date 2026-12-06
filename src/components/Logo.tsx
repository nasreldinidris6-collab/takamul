import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "full" | "mark" | "inverse";
  className?: string;
}

/**
 * NOTE: The original TAKAMUL calligraphic wordmark is a copyrighted brand asset.
 * This is a type-based identity lockup using the brand palette (green #073F32,
 * gold #A88838) — not a recreation of the original calligraphy. Replace this
 * component with the official SVG/PNG when the asset file is provided.
 */
export function Logo({ size = "md", variant = "full", className }: LogoProps) {
  const dims = {
    sm: { h: 32, title: 20, sub: 10 },
    md: { h: 44, title: 28, sub: 11 },
    lg: { h: 64, title: 40, sub: 13 },
    xl: { h: 96, title: 64, sub: 16 },
  }[size];

  const titleColor = variant === "inverse" ? "#F8F6EF" : "#073F32";
  const goldColor = "#A88838";
  const enColor = variant === "inverse" ? "#D7C18A" : "#8B6E2B";

  if (variant === "mark") {
    return (
      <svg viewBox="0 0 64 64" width={dims.h} height={dims.h} className={className} aria-label="TAKAMUL">
        <rect x="2" y="2" width="60" height="60" rx="14" fill={titleColor} />
        <path d="M14 42 Q32 28 50 42" stroke={goldColor} strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="32" y="30" textAnchor="middle" fontFamily="Tajawal, system-ui" fontWeight="800" fontSize="20" fill="#F8F6EF">
          تك
        </text>
      </svg>
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)} style={{ height: dims.h }}>
      <svg viewBox="0 0 44 44" width={dims.h * 0.95} height={dims.h * 0.95} aria-hidden>
        <rect x="2" y="2" width="40" height="40" rx="10" fill={titleColor} />
        <path d="M10 30 Q22 20 34 30" stroke={goldColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text x="22" y="22" textAnchor="middle" fontFamily="Tajawal, system-ui" fontWeight="800" fontSize="13" fill="#F8F6EF">
          تك
        </text>
      </svg>
      <div className="flex flex-col leading-none">
        <span style={{ color: titleColor, fontSize: dims.title, fontWeight: 800, letterSpacing: "-0.02em" }}>
          تكامل
        </span>
        <span
          style={{
            color: enColor,
            fontSize: dims.sub,
            fontWeight: 600,
            letterSpacing: "0.18em",
            marginTop: 2,
          }}
        >
          TAKAMUL
        </span>
      </div>
    </div>
  );
}
