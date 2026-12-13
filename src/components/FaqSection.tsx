import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import { FAQ_ITEMS, SITE_LINKS } from "../config/siteConfig";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-surface"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 self-start"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              คำถามที่พบบ่อย
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              ข้อมูลสำคัญเกี่ยวกับรูปแบบการเรียน ราคา Pre-Sell และเอกสารสำหรับองค์กร
            </p>
            <a
              href={SITE_LINKS.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-hover transition-colors"
            >
              <span>สอบถามเพิ่มเติมทาง Linktree</span>
              <ArrowUpRight weight="bold" className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right hairline accordion */}
          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-gold transition-colors"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-ink">
                      {item.question}
                    </span>
                    <Plus
                      weight="bold"
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isOpen ? "rotate-45 text-gold" : "text-muted"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.32, 0.72, 0, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-8 text-sm sm:text-base text-muted leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
