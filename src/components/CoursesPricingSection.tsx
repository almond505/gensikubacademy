import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, Clock, Sparkle } from "@phosphor-icons/react";
import {
  GUIDE_1_MODULES,
  OFFERS,
  getB2CLink,
} from "../config/siteConfig";
import { KineticButton } from "./ui/KineticButton";
import { SpotlightCard } from "./ui/SpotlightCard";

export function CoursesPricingSection() {
  const [syllabusOpen, setSyllabusOpen] = useState(false);

  const guide1 = OFFERS.find((o) => o.id === "guide-1")!;
  const bundle = OFFERS.find((o) => o.id === "bundle")!;
  const guide2 = OFFERS.find((o) => o.id === "guide-2")!;

  return (
    <section
      id="courses"
      className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-obsidian"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-3xl mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.15]">
            คอร์สออนไลน์สั้นกระชับ จบใน{" "}
            <span className="whitespace-nowrap text-[#F5C531]">45-60 นาที</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            ออนไลน์ 100% เรียนได้ทันทีผ่านมือถือและคอมพิวเตอร์ ไม่มีคอร์สออนไซต์
            เลือกเส้นทางที่ตรงกับเป้าหมายของคุณ
          </p>
        </motion.div>

        {/* Flagship Full-Width Card: Guide #1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className="mb-8"
        >
          <SpotlightCard
            highlight
            as="article"
            innerClassName="p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface-elevated aspect-4/3">
                  <img
                    src={guide1.coverImage}
                    alt={guide1.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/30 px-3.5 py-1 text-xs font-semibold text-gold">
                    <Sparkle weight="fill" className="w-3.5 h-3.5" />
                    Pre-Sell Open
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3.5 py-1 text-xs font-medium text-muted">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    45-60 นาที · Self-Paced Online
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {guide1.title}
                </h3>
                <p className="mt-2 text-base text-muted leading-relaxed">
                  {guide1.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {guide1.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-ink/90"
                    >
                      <CheckCircle
                        weight="fill"
                        className="w-5 h-5 text-gold shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <div className="text-xs font-medium text-muted uppercase tracking-wider">
                      ราคา Early Bird
                    </div>
                    <div className="flex items-baseline gap-2.5 mt-1 tabular-nums">
                      <span className="font-display text-3xl sm:text-4xl font-bold text-gold">
                        {guide1.price}
                      </span>
                      {guide1.originalPrice && (
                        <span className="text-base text-muted line-through">
                          {guide1.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <KineticButton
                      variant="ghost"
                      size="md"
                      icon="caret"
                      ariaExpanded={syllabusOpen}
                      onClick={() => setSyllabusOpen((prev) => !prev)}
                    >
                      {syllabusOpen ? "ซ่อนเนื้อหา 4 บทเรียน" : "ดูเนื้อหา 4 บทเรียน"}
                    </KineticButton>

                    <KineticButton
                      variant="primary"
                      size="md"
                      href={getB2CLink(guide1.keyword)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      สมัคร Guide #1 · ฿790
                    </KineticButton>
                  </div>
                </div>
              </div>
            </div>

            {/* Expandable 4-Module Syllabus Disclosure */}
            <AnimatePresence initial={false}>
              {syllabusOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-7 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {GUIDE_1_MODULES.map((mod) => (
                      <div
                        key={mod.step}
                        className="rounded-2xl border border-white/10 bg-[#0D0F13] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold mb-2 tabular-nums">
                          <span className="text-gold">MODULE {mod.step}</span>
                          <span className="text-muted">{mod.duration}</span>
                        </div>
                        <h4 className="font-display text-base font-semibold text-ink">
                          {mod.title}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                          {mod.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </motion.div>

        {/* 2-Column Split Below: All-in-One Bundle + Guide #2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: All-in-One Bundle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.32, 0.72, 0, 1] }}
            className="h-full"
          >
            <SpotlightCard
              highlight
              as="article"
              className="h-full"
              innerClassName="p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs font-bold text-obsidian">
                    <Sparkle weight="fill" className="w-3.5 h-3.5" />
                    Early Access · คุ้มที่สุด
                  </span>
                  <span className="text-xs font-medium text-gold">
                    Guide #1 + Guide #2 + Thai Templates
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {bundle.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                  {bundle.subtitle}
                </p>

                <ul className="mt-6 space-y-3">
                  {bundle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-ink/90"
                    >
                      <CheckCircle
                        weight="fill"
                        className="w-5 h-5 text-gold shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-muted uppercase tracking-wider">
                    Early Access Bundle
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-1 tabular-nums">
                    <span className="font-display text-3xl font-bold text-gold">
                      {bundle.price}
                    </span>
                    {bundle.originalPrice && (
                      <span className="text-sm text-muted line-through">
                        {bundle.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                <KineticButton
                  variant="primary"
                  size="md"
                  href={getB2CLink(bundle.keyword)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  จอง Bundle · ฿2,490
                </KineticButton>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Guide #2 Waitlist */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="h-full"
          >
            <SpotlightCard
              as="article"
              className="h-full"
              innerClassName="p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center mb-5">
                  <div className="sm:col-span-5 overflow-hidden rounded-2xl border border-white/10 bg-surface-elevated aspect-4/3">
                    <img
                      src={guide2.coverImage}
                      alt={guide2.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      loading="lazy"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-muted mb-3">
                      Waitlist Only
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                      {guide2.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">
                      {guide2.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {guide2.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink/90"
                    >
                      <CheckCircle
                        weight="fill"
                        className="w-5 h-5 text-gold shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-muted">
                    รอบถัดไป · 45-60 นาที
                  </div>
                  <div className="font-display text-xl font-bold text-ink mt-0.5">
                    เปิดลงทะเบียนล่วงหน้า
                  </div>
                </div>

                <KineticButton
                  variant="secondary"
                  size="md"
                  href={getB2CLink(guide2.keyword)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ลงชื่อรอ Guide #2
                </KineticButton>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
