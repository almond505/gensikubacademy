import { motion } from "motion/react";
import { TRUSTED_BRANDS } from "../config/siteConfig";

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 240,
  damping: 26,
};

export function TrustedBrandsSection() {
  const marqueeBrands = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS];

  return (
    <section
      id="brands"
      className="border-y border-white/10 bg-[#0A0B0D] py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING_TRANSITION}
          className="text-center"
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            ลูกค้าที่<span className="text-[#F5C531]">ไว้วางใจ</span>เรา
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ...SPRING_TRANSITION, delay: 0.06 }}
          className="marquee-wrapper marquee-mask mt-12 overflow-hidden py-2"
        >
          <div className="marquee-track gap-5 pr-5">
            {marqueeBrands.map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#121418] p-3 transition-transform duration-500 hover:scale-105 hover:border-[#F5C531]/40 sm:h-32 sm:w-32"
              >
                <img
                  src={brand.logoPath}
                  alt={brand.name}
                  className="h-full w-full rounded-xl object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
