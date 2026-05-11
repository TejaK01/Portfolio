import React from "react";

interface TechBadgeProps {
  label: string;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({
  label,
  variant = "default",
  className = "",
}) => {
  const base =
    "inline-flex items-center gap-1.5 font-mono-code text-[11px] sm:text-xs px-3 py-1.5 rounded-md font-medium tracking-wide transition-colors duration-200";

  const variants: Record<string, string> = {
    default:
      "bg-[#1a1c20] border border-[#2d3139] text-[#D7E2EA] hover:border-[#4DA8FF]/50 hover:text-[#4DA8FF]",
    accent:
      "bg-[#4DA8FF]/10 border border-[#4DA8FF]/30 text-[#4DA8FF] hover:bg-[#4DA8FF]/20",
    outline:
      "bg-transparent border border-[#D7E2EA]/30 text-[#D7E2EA]/80 hover:border-[#D7E2EA] hover:text-white",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
      {label}
    </span>
  );
};
