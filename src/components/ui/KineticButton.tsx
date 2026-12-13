import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CaretDown,
  InstagramLogo,
  Phone,
} from "@phosphor-icons/react";

export interface KineticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: "arrow-up-right" | "arrow-down" | "phone" | "instagram" | "caret";
  className?: string;
  ariaExpanded?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<KineticButtonProps["size"]>, string> = {
  sm: "h-10 pl-4 pr-1.5 text-sm",
  md: "h-12 pl-5 pr-2 text-sm sm:text-base",
  lg: "h-14 pl-6 pr-2.5 text-base",
};

const BADGE_SIZE_CLASSES: Record<
  NonNullable<KineticButtonProps["size"]>,
  string
> = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-9 w-9",
};

const VARIANT_CLASSES: Record<
  NonNullable<KineticButtonProps["variant"]>,
  string
> = {
  primary:
    "bg-[#F5C531] text-[#0A0B0D] hover:bg-[#FFD24D] shadow-[0_8px_28px_-6px_rgba(245,197,49,0.45)]",
  secondary:
    "border border-white/15 bg-[#15181E] text-white hover:border-[#F5C531]/45 hover:bg-[#191C22]",
  ghost:
    "border border-white/10 bg-white/[0.03] text-[#F8FAFC] hover:border-white/20 hover:bg-white/[0.06]",
};

const BADGE_VARIANT_CLASSES: Record<
  NonNullable<KineticButtonProps["variant"]>,
  string
> = {
  primary: "bg-[#0A0B0D] text-[#F5C531]",
  secondary: "bg-white/10 text-[#F5C531]",
  ghost: "bg-white/10 text-[#F8FAFC]",
};

function renderIcon(
  icon: NonNullable<KineticButtonProps["icon"]>,
  ariaExpanded?: boolean,
) {
  switch (icon) {
    case "arrow-down":
      return (
        <ArrowDown
          weight="bold"
          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0.5"
        />
      );
    case "phone":
      return (
        <Phone
          weight="bold"
          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110"
        />
      );
    case "instagram":
      return (
        <InstagramLogo
          weight="bold"
          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110"
        />
      );
    case "caret":
      return (
        <CaretDown
          weight="bold"
          className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            ariaExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
          }`}
        />
      );
    case "arrow-up-right":
    default:
      return (
        <ArrowUpRight
          weight="bold"
          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      );
  }
}

export function KineticButton({
  children,
  href,
  onClick,
  target,
  rel,
  variant = "primary",
  size = "md",
  icon = "arrow-up-right",
  className = "",
  ariaExpanded,
}: KineticButtonProps) {
  const baseClasses = `group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-semibold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  const badge = (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 ${BADGE_SIZE_CLASSES[size]} ${BADGE_VARIANT_CLASSES[variant]}`}
    >
      {renderIcon(icon, ariaExpanded)}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-expanded={ariaExpanded}
        className={baseClasses}
      >
        <span>{children}</span>
        {badge}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={ariaExpanded}
      className={`cursor-pointer ${baseClasses}`}
    >
      <span>{children}</span>
      {badge}
    </button>
  );
}
