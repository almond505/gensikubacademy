import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  highlight?: boolean;
  as?: "div" | "article";
}

export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  highlight = false,
  as = "div",
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(245, 197, 49, 0.14), transparent 70%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-999);
    mouseY.set(-999);
  }

  const Component = as === "article" ? "article" : "div";

  return (
    <Component
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-[1.75rem] border bg-white/[0.025] p-1.5 transition-colors duration-500 ${
        highlight
          ? "border-[#F5C531]/35 hover:border-[#F5C531]/55"
          : "border-white/10 hover:border-white/20"
      } ${className}`}
    >
      <div
        className={`relative h-full overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-[#111317] ${
          highlight
            ? "shadow-[inset_0_1px_0_rgba(245,197,49,0.22)]"
            : "shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        } ${innerClassName}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </Component>
  );
}
