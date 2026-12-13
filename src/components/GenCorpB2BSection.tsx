import { motion } from "motion/react";
import {
  Buildings,
  Receipt,
  ShieldCheck,
  VideoCamera,
} from "@phosphor-icons/react";
import { GENCORP_B2B, SITE_LINKS } from "../config/siteConfig";
import { KineticButton } from "./ui/KineticButton";
import { SpotlightCard } from "./ui/SpotlightCard";

const COMPLIANCE_PILLS = [
  "ใบกำกับภาษีเต็มรูปแบบ",
  "หัก ณ ที่จ่าย 3%",
  "มัดจำ 50%",
  "ลดหย่อนภาษี 200% (ยป.1 ยื่นล่วงหน้า 30 วัน)",
];

export function GenCorpB2BSection() {
  return (
    <section
      id="gencorp"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-obsidian"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
        >
          <SpotlightCard highlight innerClassName="p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                {/* Single allowed eyebrow across bottom sections */}
                <div className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-gold mb-4">
                  GEN.CORP · FOR BRANDS &amp; TEAMS
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink leading-[1.18]">
                  {GENCORP_B2B.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {GENCORP_B2B.subtitle}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[#0D0F13] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <div className="flex items-center gap-2 text-gold font-display font-semibold text-base mb-1.5">
                      <VideoCamera weight="fill" className="w-5 h-5 shrink-0" />
                      <span>{GENCORP_B2B.services[0].title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {GENCORP_B2B.services[0].description}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0D0F13] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <div className="flex items-center gap-2 text-gold font-display font-semibold text-base mb-1.5">
                      <Buildings weight="fill" className="w-5 h-5 shrink-0" />
                      <span>{GENCORP_B2B.services[1].title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {GENCORP_B2B.services[1].description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {COMPLIANCE_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink/90"
                    >
                      <Receipt className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{pill}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D0F13] p-6 sm:p-7 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <ShieldCheck weight="fill" className="w-4 h-4 text-gold" />
                    <span>Corporate Workshop &amp; Production</span>
                  </div>
                  <div className="mt-3 font-display text-3xl sm:text-4xl font-bold text-gold tabular-nums">
                    เริ่มต้น ฿59,000/วัน
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {GENCORP_B2B.priceNote}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3">
                  <KineticButton
                    variant="primary"
                    size="md"
                    icon="instagram"
                    href={SITE_LINKS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full justify-between"
                  >
                    คุยงาน Gen.corp
                  </KineticButton>

                  <KineticButton
                    variant="secondary"
                    size="md"
                    icon="phone"
                    href={SITE_LINKS.phoneHref}
                    className="w-full justify-between"
                  >
                    โทร 06-1424-1493
                  </KineticButton>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
