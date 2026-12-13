import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { assetUrl, getB2CLink } from "../config/siteConfig";
import { KineticButton } from "./ui/KineticButton";

const NAV_LINKS = [
  { href: "#courses", label: "หลักสูตร" },
  { href: "#why", label: "ทำไมต้องเรา" },
  { href: "#brands", label: "ผลงานลูกค้า" },
  { href: "#gencorp", label: "สำหรับองค์กร" },
] as const;

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const guide1Link = getB2CLink("GUIDE1");

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto flex h-[64px] max-w-5xl items-center justify-between rounded-full border border-white/12 bg-[#0F1115]/82 px-4 pl-5 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl sm:px-5">
          <a
            href="#"
            className="flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="GENSI kub ACADEMY Home"
          >
            <img
              src={assetUrl("assets/gensi-logo.png")}
              alt="GENSI kub"
              className="h-8 w-auto object-contain"
            />
            <span className="rounded-full border border-[#F5C531]/30 bg-[#F5C531]/10 px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wider text-[#F5C531]">
              ACADEMY
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-white/80 transition-colors duration-300 hover:text-[#F5C531]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center md:flex">
            <KineticButton
              size="sm"
              href={guide1Link}
              target="_blank"
              rel="noopener noreferrer"
            >
              สมัคร Guide #1 · ฿790
            </KineticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
            className="relative inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] text-white transition-colors hover:border-[#F5C531]/40 md:hidden"
          >
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: 45, y: 4 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.3, ease: FLUID_EASE }}
              className="block h-0.5 w-4.5 rounded-full bg-current"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: -45, y: -4 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.3, ease: FLUID_EASE }}
              className="block h-0.5 w-4.5 rounded-full bg-current"
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: FLUID_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[#0A0B0D]/90 px-6 backdrop-blur-3xl md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex w-full max-w-sm flex-col gap-3"
            >
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.06,
                    ease: FLUID_EASE,
                  }}
                  className="rounded-2xl border border-white/10 bg-[#121418]/80 px-5 py-4 font-display text-xl font-semibold text-white transition-colors hover:border-[#F5C531]/40 hover:text-[#F5C531]"
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.36,
                  delay: NAV_LINKS.length * 0.06,
                  ease: FLUID_EASE,
                }}
                className="pt-4"
              >
                <KineticButton
                  size="lg"
                  href={guide1Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  สมัคร Guide #1 · ฿790
                </KineticButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
